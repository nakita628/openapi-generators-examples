import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const travelHandler = new Hono().post(
  '/travel/trip-parser',
  sValidator(
    'json',
    type({
      'metaData?': type({
        'documentType?': type('string').describe(
          'Type of the document in the payload defined by the "grammarOwner"',
        ),
        'encoding?': type("'BASE_64' | 'BASE_64_URL'").describe('Example: BASE_64'),
        'name?': type('string').describe(
          'Document name: name of the document in the payload (namespace, see domain)',
        ),
      }).describe(
        'Meta data associated to payload inside document envelope, helping to read/understand the DocumentEnvelope payload.',
      ),
      'payload?': type('string').describe(
        'This contains the payload of the document. It can either be raw data or encoded data in b6se4. see details in metaData block.',
      ),
    }).describe(
      'Data model to convey any kind of document, any format with associated meta data to help the identification and the decoding.',
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
