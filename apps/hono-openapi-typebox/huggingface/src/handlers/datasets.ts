import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:namespace/:repo/resolve/:rev/:path',
    describeRoute({
      description: 'This endpoint requires to follow redirection',
      summary: 'Resolve a file',
      tags: ['datasets'],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      hash: Type.String({ description: 'The XET hash of the file' }),
                      refreshUrl: Type.String({ description: 'The XET auth URL for the file' }),
                      reconstructionUrl: Type.String({
                        description: 'The XET reconstruction URL for the file',
                      }),
                      etag: Type.String({ description: 'The ETag of the file' }),
                      size: Type.Number({ description: 'The size of the file' }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description:
            'The XET file info only available if the accept header is set to application/vnd.xet-fileinfo+json',
        },
        '302': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Redirection to file',
        },
        '304': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Not modified',
        },
        '307': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Redirection to Xet endpoint',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          repo: Type.String(),
          rev: Type.String(),
          path: Type.String({ description: 'Wildcard path parameter' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          range: Type.Optional(
            Type.String({ description: 'The range in bytes of the file to download' }),
          ),
          accept: Type.Optional(
            Type.Literal('application/vnd.xet-fileinfo+json', {
              description:
                'Returns json information about the XET file info - if the file is a xet file',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets/:namespace/:repo/ask-access',
    describeRoute({
      description:
        'Request access to a gated repository. The fields requested by repository card metadata (https://huggingface.co/docs/hub/en/models-gated#customize-requested-information)',
      summary: 'Request access',
      tags: ['datasets'],
      responses: {
        '303': {
          content: {
            'application/json': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema' },
            },
          },
          description: 'Redirection to the repo',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), repo: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:namespace/:repo/user-access-report',
    describeRoute({
      description: 'Export a report of all access requests for a gated repository',
      summary: 'Export access report',
      tags: ['datasets'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'The report of all access requests for a gated repository',
          headers: {
            'Content-Disposition': {
              schema: { $schema: 'https://json-schema.org/draft/2020-12/schema', type: 'string' },
              description: 'The filename of the report',
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), repo: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
