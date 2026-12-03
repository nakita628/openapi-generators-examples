import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const documentHandler = new Hono()
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary: 'Retrieves a specific document from the BCLaws legislative repository (HTML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aspectId: Type.Optional(
            Type.Union(
              [
                Type.Literal('complete'),
                Type.Literal('corpreg'),
                Type.Literal('bcgaz1'),
                Type.Literal('bcgaz2'),
                Type.Literal('oic'),
                Type.Literal('psl'),
                Type.Literal('ecb'),
                Type.Literal('hscr'),
                Type.Literal('arch_oic'),
              ],
              { default: 'complete' },
            ),
          ),
          civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
          civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (HTML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aspectId: Type.Optional(
            Type.Union(
              [
                Type.Literal('complete'),
                Type.Literal('corpreg'),
                Type.Literal('bcgaz1'),
                Type.Literal('bcgaz2'),
                Type.Literal('oic'),
                Type.Literal('psl'),
                Type.Literal('ecb'),
                Type.Literal('hscr'),
                Type.Literal('arch_oic'),
              ],
              { default: 'complete' },
            ),
          ),
          civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
          civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
          searchString: Type.Optional(Type.String({ default: 'water' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary: 'Retrieves a specific document from the BCLaws legislative repository (XML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aspectId: Type.Optional(
            Type.Union(
              [
                Type.Literal('complete'),
                Type.Literal('corpreg'),
                Type.Literal('bcgaz1'),
                Type.Literal('bcgaz2'),
                Type.Literal('oic'),
                Type.Literal('psl'),
                Type.Literal('ecb'),
                Type.Literal('hscr'),
                Type.Literal('arch_oic'),
              ],
              { default: 'complete' },
            ),
          ),
          civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
          civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
    describeRoute({
      description:
        'The /document API allows you to retrieve actual documents from the BCLaws legislative repository. To retrieve a document from the repository you need the aspect identifier and two other specific pieces of information about the document: the index identifier and the document identifier. These unique identifiers can be retrieved from the /content API.',
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        'Retrieves a specific document from the BCLaws legislative repository with search text highlighted (XML format)',
      tags: ['document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aspectId: Type.Optional(
            Type.Union(
              [
                Type.Literal('complete'),
                Type.Literal('corpreg'),
                Type.Literal('bcgaz1'),
                Type.Literal('bcgaz2'),
                Type.Literal('oic'),
                Type.Literal('psl'),
                Type.Literal('ecb'),
                Type.Literal('hscr'),
                Type.Literal('arch_oic'),
              ],
              { default: 'complete' },
            ),
          ),
          civixIndexId: Type.Optional(Type.String({ default: 'statreg' })),
          civixDocumentId: Type.Optional(Type.String({ default: '01009_01' })),
          searchString: Type.Optional(Type.String({ default: 'water' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
