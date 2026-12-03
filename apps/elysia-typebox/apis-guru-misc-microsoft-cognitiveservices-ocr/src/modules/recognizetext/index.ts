import { Elysia, t } from 'elysia'
import { ComputerVisionErrorSchema, ImageUrlSchema } from '../../components/schemas'
import { RecognizetextModel } from './model'

export const recognizetext = new Elysia()
  .model({ ComputerVisionError: ComputerVisionErrorSchema, ImageUrl: ImageUrlSchema })
  .post('/recognizeText', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RecognizetextModel.RecognizeTextQuery,
    body: 'ImageUrl',
    response: { 202: t.Void(), default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        "Recognize Text operation. When you use the Recognize Text interface, the response contains a field called 'Operation-Location'. The 'Operation-Location' field contains the URL that you must use for your Get Recognize Text Operation Result operation.",
      operationId: 'RecognizeText',
    },
  })
