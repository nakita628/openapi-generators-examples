import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MmeSchema } from '../components'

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

export const mmeHandler = new Hono()
  .post(
    '/mme/disease',
    describeRoute({
      operationId: 'post_disease_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to diseases based on their phenotypes',
      tags: ['mme'],
    }),
    validator('json', toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/fly',
    describeRoute({
      operationId: 'post_fly_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to fruit fly genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/mouse',
    describeRoute({
      operationId: 'post_mouse_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to mouse genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/nematode',
    describeRoute({
      operationId: 'post_nematode_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to nematode genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mme/zebrafish',
    describeRoute({
      operationId: 'post_zebrafish_mme',
      responses: { '200': { description: 'Success' } },
      summary: 'Match a patient to zebrafish genes based on similar phenotypes',
      tags: ['mme'],
    }),
    validator('json', toStandardSchemaV1(MmeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
