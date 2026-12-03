import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/details/:endpointName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointName: Schema.String.annotate({ jsonSchemaExamples: ['listAcceptedNodes'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:sectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sectionId: Schema.String.annotate({ jsonSchemaExamples: ['nodes'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
