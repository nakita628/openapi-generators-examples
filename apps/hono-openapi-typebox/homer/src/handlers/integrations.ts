import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GrafanaStatusResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaDashboardResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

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

export const integrationsHandler = new Hono()
  .get(
    '/integrations/grafana/status',
    describeRoute({
      tags: ['Integrations'],
      summary: 'Grafana status',
      operationId: 'grafanaStatusGet',
      responses: {
        '200': {
          description: 'Status',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GrafanaStatusResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/grafana/folders',
    describeRoute({
      tags: ['Integrations'],
      summary: 'Grafana folders',
      operationId: 'grafanaFoldersList',
      responses: {
        '200': {
          description: 'Folders',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GrafanaFoldersResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[limit]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[cursor]': Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/grafana/dashboards/:uid',
    describeRoute({
      tags: ['Integrations'],
      summary: 'Grafana dashboard by UID',
      operationId: 'grafanaDashboardGet',
      responses: {
        '200': {
          description: 'Dashboard',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GrafanaDashboardResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
