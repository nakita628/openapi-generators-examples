import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TaxonomyIdSchema,
  GetTaxonomiesResponseResponse,
  TaxonomiesResponseResponse,
  EnableTaxonomyResponseResponse,
  DisableTaxonomyResponseResponse,
  UpdateTaxonomiesResponseResponse,
  GetTaxonomyTagsResponseResponse,
  ExportTaxonomyTagsResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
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

export const taxonomiesHandler = new Hono()
  .get(
    '/taxonomies',
    describeRoute({
      summary: 'Get taxonomies',
      operationId: 'getTaxonomies',
      tags: ['Taxonomies'],
      responses: {
        '200': GetTaxonomiesResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/view/:taxonomyId',
    describeRoute({
      summary: 'Get a taxonomy by ID',
      operationId: 'getTaxonomyById',
      tags: ['Taxonomies'],
      responses: {
        '200': TaxonomiesResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/enable/:taxonomyId',
    describeRoute({
      summary: 'Enable taxonomy',
      operationId: 'enableTaxonomy',
      tags: ['Taxonomies'],
      responses: {
        '200': EnableTaxonomyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/disable/:taxonomyId',
    describeRoute({
      summary: 'Disable taxonomy',
      operationId: 'disableTaxonomy',
      tags: ['Taxonomies'],
      responses: {
        '200': DisableTaxonomyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/taxonomies/update',
    describeRoute({
      summary: 'Update taxonomies',
      operationId: 'updateTaxonomies',
      tags: ['Taxonomies'],
      responses: {
        '200': UpdateTaxonomiesResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/taxonomy_tags/:taxonomyId',
    describeRoute({
      summary: 'Get a taxonomy extended with tags used in events and attributes.',
      operationId: 'getTaxonomyTags',
      tags: ['Taxonomies'],
      responses: {
        '200': GetTaxonomyTagsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomies/export/:taxonomyId',
    describeRoute({
      summary: 'Export taxonomy.',
      operationId: 'exportTaxonomy',
      tags: ['Taxonomies'],
      responses: {
        '200': ExportTaxonomyTagsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonomyId: TaxonomyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
