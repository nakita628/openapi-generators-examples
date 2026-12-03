import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AnnotationSchema, AnnotationRequestSchema, MapPairSchema } from '../components'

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

export const annotationsHandler = new Hono()
  .post(
    '/annotations/',
    describeRoute({
      operationId: 'getAnnotationsUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AnnotationSchema))) },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes annotated to an ontology term',
      tags: ['Annotation'],
    }),
    validator('json', toStandardSchemaV1(AnnotationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/accId/:rgdId',
    describeRoute({
      operationId: 'getTermAccIdsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(MapPairSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list ontology term accession IDs annotated to an rgd object',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accId: Type.String(),
          includeChildren: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdAndSpeciesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID and speicies',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accId: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          includeChildren: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren/:objectType',
    describeRoute({
      operationId: 'getAnnotationCountByAccIdAndObjectTypeUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns annotation count for ontology accession ID and object type',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accId: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          includeChildren: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          objectType: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/reference/:refRgdId',
    describeRoute({
      operationId: 'getAnnotsByRefrerenceUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AnnotationSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations for a reference',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          refRgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/rgdId/:rgdId',
    describeRoute({
      operationId: 'getAnnotationsByRgdIdUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AnnotationSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations by RGD ID',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/rgdId/:rgdId/:ontologyPrefix',
    describeRoute({
      operationId: 'getAnnotationsByRgdIdAndOntologyUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AnnotationSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations by RGD ID and ontology prefix',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          ontologyPrefix: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/:accId/:rgdId',
    describeRoute({
      operationId: 'getAnnotationsByAccIdAndRgdIdUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AnnotationSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of annotations by RGD ID and ontology term accession ID',
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accId: Type.String(),
          rgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/annotations/:accId/:speciesTypeKey/:includeChildren',
    describeRoute({
      operationId: 'getAnnotationsUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AnnotationSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: "Returns a list annotations for an ontology term or a term and it's children",
      tags: ['Annotation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accId: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          includeChildren: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
