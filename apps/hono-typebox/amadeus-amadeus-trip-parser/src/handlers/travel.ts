import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const travelHandler = new Hono().post(
  '/travel/trip-parser',
  tbValidator(
    'json',
    Type.Object(
      {
        metaData: Type.Optional(
          Type.Object(
            {
              documentType: Type.Optional(
                Type.String({
                  description: 'Type of the document in the payload defined by the "grammarOwner"',
                  examples: ['pdf, xml, json, jpg'],
                }),
              ),
              encoding: Type.Optional(
                Type.Union([Type.Literal('BASE_64'), Type.Literal('BASE_64_URL')], {
                  description: 'Example: BASE_64',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    'Document name: name of the document in the payload (namespace, see domain)',
                }),
              ),
            },
            {
              description:
                'Meta data associated to payload inside document envelope, helping to read/understand the DocumentEnvelope payload.',
            },
          ),
        ),
        payload: Type.Optional(
          Type.String({
            description:
              'This contains the payload of the document. It can either be raw data or encoded data in b6se4. see details in metaData block.',
          }),
        ),
      },
      {
        description:
          'Data model to convey any kind of document, any format with associated meta data to help the identification and the decoding.',
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
