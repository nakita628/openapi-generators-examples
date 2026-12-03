import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BodySettingPostSettingPostSchema, HTTPValidationErrorSchema } from '../components'

export const settingHandler = new Hono()
  .get(
    '/setting',
    describeRoute({
      tags: ['設定'],
      summary: 'Setting Get',
      description: '設定ページを返します。',
      operationId: 'setting_get',
      responses: { '200': { description: 'Successful Response' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setting',
    describeRoute({
      tags: ['設定'],
      summary: 'Setting Post',
      description: '設定を更新します。',
      operationId: 'setting_post',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
    }),
    validator('form', Schema.toStandardSchemaV1(BodySettingPostSettingPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
