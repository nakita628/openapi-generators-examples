import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DnsRecordSchema } from '../components'

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'The domain name.' }),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        take: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters records matching the type. Most other filters only apply when this filter is specified.',
            }),
            Type.Null(),
          ]),
        ),
        record_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
            }),
            Type.Null(),
          ]),
        ),
        service: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters records for the service. This filter only applies to lookups of SRV records.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/:domainName/records',
    tbValidator('param', Type.Object({ domainName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ domain_name: Type.String({ description: 'The domain name.' }) }),
    ),
    tbValidator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/:domainName/records/:recordId',
    tbValidator('param', Type.Object({ domainName: Type.String(), recordId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'The domain name.' }),
        record_id: Type.String({ description: 'The id of the record.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/:domainName/records/:recordId',
    tbValidator('param', Type.Object({ domainName: Type.String(), recordId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'The domain name.' }),
        record_id: Type.String({ description: 'The id of the record.' }),
      }),
    ),
    tbValidator('json', DnsRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/:domainName/records/:recordId',
    tbValidator('param', Type.Object({ domainName: Type.String(), recordId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.String({ description: 'The domain name.' }),
        record_id: Type.String({ description: 'The id of the record.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
