import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  Error400Schema,
  Error500Schema,
  Error501Schema,
  TripSchema,
  WarningsSchema,
} from '../components'

export const travelHandler = new Hono().post(
  '/travel/trip-parser',
  describeRoute({
    description: '',
    operationId: 'PostTripParserRequest',
    responses: {
      '200': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'Successful Reply': {
                value: {
                  data: {
                    trip: {
                      products: [
                        {
                          air: {
                            arrival: { localDateTime: '2021-06-17T00:00:00' },
                            departure: { localDateTime: '2021-06-16T08:36:00' },
                            marketing: {
                              flightDesignator: { carrierCode: 'CM', flightNumber: '644' },
                            },
                          },
                        },
                        {
                          air: {
                            arrival: { localDateTime: '2021-06-17T00:00:00' },
                            departure: { localDateTime: '2021-06-16T11:21:00' },
                            marketing: {
                              flightDesignator: { carrierCode: 'CM', flightNumber: '426' },
                            },
                          },
                        },
                        {
                          air: {
                            arrival: { localDateTime: '2021-06-21T00:00:00' },
                            departure: { localDateTime: '2021-06-20T18:56:00' },
                            marketing: {
                              flightDesignator: { carrierCode: 'CM', flightNumber: '645' },
                            },
                          },
                        },
                      ],
                      reference: 'JUPDRM',
                      stakeholders: [{ name: { firstName: 'MIGUEL', lastName: 'TORRES' } }],
                    },
                  },
                },
              },
            },
            schema: resolver(
              v.object({ data: TripSchema, warnings: v.optional(v.array(WarningsSchema)) }),
            ),
          },
        },
        description: 'Successful Reply',
      },
      '400': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'Error 400': {
                value: {
                  errors: [
                    {
                      code: 4926,
                      detail: 'Wrong file format! Please resend your file in HTML/PDF/EML format',
                      status: 400,
                      title: 'INVALD DATA RECEIVED',
                    },
                  ],
                },
              },
            },
            schema: resolver(Error400Schema),
          },
        },
        description:
          'Bad Request\n\ncode    | title                                 \n------- | ------------------------------------- \n4926    | INVALID DATA RECEIVED                          \n32171   | MANDATORY DATA MISSING ',
      },
      '500': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'Error 500': {
                value: { errors: [{ code: 141, status: 500, title: 'SYSTEM ERROR HAS OCCURRED' }] },
              },
            },
            schema: resolver(Error500Schema),
          },
        },
        description:
          'Internal Server Error\n\ncode    | title                                 \n------- | ------------------------------------- \n141     | SYSTEM ERROR HAS OCCURRED',
      },
      '501': {
        content: {
          'application/vnd.amadeus+json': {
            examples: {
              'Error 501': {
                value: { errors: [{ code: 141, status: 501, title: 'UNABLE TO SUPPORT' }] },
              },
            },
            schema: resolver(Error501Schema),
          },
        },
        description:
          'Not Implemented\n\ncode    | title                                 \n------- | ------------------------------------- \n141     | UNABLE TO SUPPORT',
      },
    },
    summary: 'POST Trip Parser request',
    tags: ['Trip'],
  }),
  validator(
    'json',
    v.pipe(
      v.partial(
        v.object({
          metaData: v.pipe(
            v.partial(
              v.object({
                documentType: v.pipe(
                  v.string(),
                  v.description(
                    'Type of the document in the payload defined by the "grammarOwner"',
                  ),
                  v.metadata({ examples: ['pdf, xml, json, jpg'] }),
                ),
                encoding: v.pipe(
                  v.picklist(['BASE_64', 'BASE_64_URL']),
                  v.description('Example: BASE_64'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'Document name: name of the document in the payload (namespace, see domain)',
                  ),
                ),
              }),
            ),
            v.description(
              'Meta data associated to payload inside document envelope, helping to read/understand the DocumentEnvelope payload.',
            ),
          ),
          payload: v.pipe(
            v.string(),
            v.description(
              'This contains the payload of the document. It can either be raw data or encoded data in b6se4. see details in metaData block.',
            ),
          ),
        }),
      ),
      v.description(
        'Data model to convey any kind of document, any format with associated meta data to help the identification and the decoding.',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
