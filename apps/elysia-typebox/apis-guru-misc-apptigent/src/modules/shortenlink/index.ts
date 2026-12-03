import { Elysia } from 'elysia'
import { OutputStringSchema } from '../../components/schemas'
import { ShortenlinkModel } from './model'

export const shortenlink = new Elysia()
  .model({ OutputString: OutputStringSchema })
  .post('/ShortenLink', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShortenlinkModel.ShortenLinkBody,
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Shorten hyperlink',
      description: 'Generate a simple, short URL from a complex URL',
      operationId: 'ShortenLink',
    },
  })
