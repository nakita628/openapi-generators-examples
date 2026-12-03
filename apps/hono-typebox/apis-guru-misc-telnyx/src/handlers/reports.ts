import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MdrPostDetailReportRequestSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports/batch_mdr_reports',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/batch_mdr_reports',
    tbValidator('json', MdrPostDetailReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reports/batch_mdr_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/reports/batch_mdr_reports/:id', (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/cdr_usage_reports/sync',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        aggregation_type: Type.Union(
          [
            Type.Literal('NO_AGGREGATION'),
            Type.Literal('CONNECTION'),
            Type.Literal('TAG'),
            Type.Literal('BILLING_GROUP'),
          ],
          { examples: ['no_aggregation'] },
        ),
        product_breakdown: Type.Union(
          [
            Type.Literal('NO_BREAKDOWN'),
            Type.Literal('DID_VS_TOLL_FREE'),
            Type.Literal('COUNTRY'),
            Type.Literal('DID_VS_TOLL_FREE_PER_COUNTRY'),
          ],
          { examples: ['no_breakdown'] },
        ),
        connections: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { examples: [1234567890123] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/mdr_usage_reports',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/reports/mdr_usage_reports', (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/mdr_usage_reports/sync',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        end_date: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        aggregation_type: Type.Union(
          [Type.Literal('NO_AGGREGATION'), Type.Literal('PROFILE'), Type.Literal('TAGS')],
          { examples: ['profile'] },
        ),
        profiles: Type.Optional(
          Type.Array(Type.String({ examples: ['My profile'] }), { examples: ['My profile'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reports/mdr_usage_reports/:id', (c) => { throw new Error('Not implemented') })
  .delete('/reports/mdr_usage_reports/:id', (c) => { throw new Error('Not implemented') })
  .get(
    '/reports/mdrs',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
        id: Type.Optional(
          Type.String({
            description: 'Message uuid',
            examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'],
          }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('INBOUND'), Type.Literal('OUTBOUND')], {
            description: 'Direction (inbound or outbound)',
            examples: ['INBOUND'],
          }),
        ),
        profile: Type.Optional(
          Type.String({ description: 'Name of the profile', examples: ['My profile'] }),
        ),
        cld: Type.Optional(
          Type.String({ description: 'Destination number', examples: ['+15551237654'] }),
        ),
        cli: Type.Optional(
          Type.String({ description: 'Origination number', examples: ['+15551237654'] }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('GW_TIMEOUT'),
              Type.Literal('DELIVERED'),
              Type.Literal('DLR_UNCONFIRMED'),
              Type.Literal('DLR_TIMEOUT'),
              Type.Literal('RECEIVED'),
              Type.Literal('GW_REJECT'),
              Type.Literal('FAILED'),
            ],
            { description: 'Message status', examples: ['DELIVERED'] },
          ),
        ),
        message_type: Type.Optional(
          Type.Union([Type.Literal('SMS'), Type.Literal('MMS')], {
            description: 'Type of message',
            examples: ['SMS'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/wdrs',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String({ examples: ['2021-05-01T00:00:00Z'] })),
        end_date: Type.Optional(Type.String({ examples: ['2021-06-01T00:00:00Z'] })),
        id: Type.Optional(
          Type.String({
            description: 'WDR uuid',
            examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'],
          }),
        ),
        mcc: Type.Optional(Type.String({ description: 'Mobile country code', examples: ['204'] })),
        mnc: Type.Optional(Type.String({ description: 'Mobile network code', examples: ['01'] })),
        imsi: Type.Optional(
          Type.String({
            description: 'International mobile subscriber identity',
            examples: ['123456'],
          }),
        ),
        sim_group_name: Type.Optional(
          Type.String({ description: 'Sim group name', examples: ['sim name'] }),
        ),
        sim_group_id: Type.Optional(
          Type.String({
            description: 'Sim group unique identifier',
            examples: ['f05a189f-7c46-4531-ac56-1460dc465a42'],
          }),
        ),
        sim_card_id: Type.Optional(
          Type.String({
            description: 'Sim card unique identifier',
            examples: ['877f80a6-e5b2-4687-9a04-88076265720f'],
          }),
        ),
        phone_number: Type.Optional(
          Type.String({ description: 'Phone number', examples: ['+12345678910'] }),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            examples: ['created_at'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
