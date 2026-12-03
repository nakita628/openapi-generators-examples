import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema } from '../components'

export const connectWavesHandler = new Hono().post(
  '/connect_waves',
  describeRoute({
    tags: ['音声合成'],
    summary: 'Base64 エンコードされた複数の WAV データを一つに結合する',
    description: 'Base64 エンコードされた WAV データを一つに結合し、WAV ファイルで返します。',
    operationId: 'connect_waves',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'audio/wav': { schema: resolver(type('File')) } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator('json', type('string[]')),
  (c) => { throw new Error('Not implemented') },
)
