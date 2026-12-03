import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ExportAddressSchema, ExportAddressRequestSchema } from '../components'

export const exportAddressHandler = new Hono().post(
  '/exportAddress',
  describeRoute({
    deprecated: false,
    description: 'Returns all ethereum addresses created with an account.',
    operationId: 'exportAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              content:
                "{'version':3,'id':'85b790ff-408e-42b8-b123-bec9523964dc','address':'71892889ed4d79d88ab6ea3783b571b8ece9bef4','crypto':{'ciphertext':'9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f','cipherparams':{'iv':'76e6f2497b9f2a8e024fc752a5418a6d'},'cipher':'aes-128-ctr','kdf':'scrypt','kdfparams':{'dklen':32,'salt':'d11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4','n':131072,'r':8,'p':1},'mac':'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9'}}",
              filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
              ok: true,
            },
            schema: resolver(Schema.toStandardSchemaV1(ExportAddressSchema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'exportAddress',
    tags: ['Address Requests'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.annotate({
          jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
        }),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ExportAddressRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
