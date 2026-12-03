import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AbuseTicketSchema = type({
  closed: type('boolean').describe('Is this abuse ticket closed?'),
  closedAt: type('string').describe('The date the abuse ticket was closed'),
  createdAt: type('string').describe('The date the abuse ticket was created'),
  domainIp: type('string').describe('The domain or IP the suspected abuse was reported against'),
  reporter: type('string').describe(
    'The shopper id of the person who reported the suspected abuse',
  ),
  source: type('string').describe('The single URL or IP the suspected abuse was reported against'),
  target: type('string').describe('The company the suspected abuse is targeting'),
  ticketId: type('string').describe('Abuse ticket ID'),
  type: type(
    "'A_RECORD' | 'CHILD_ABUSE' | 'CONTENT' | 'FRAUD_WIRE' | 'IP_BLOCK' | 'MALWARE' | 'NETWORK_ABUSE' | 'PHISHING' | 'SPAM'",
  ).describe('The type of abuse being reported'),
}).describe('The associated fields returned, given a unique abuse ticket id')

export type AbuseTicket = typeof AbuseTicketSchema.infer

export const AbuseTicketCreateSchema = type({
  'info?': type('string').describe(
    'Additional information that may assist the abuse investigator. ie: server logs or email headers/body for SPAM',
  ),
  'infoUrl?': type('string.url').describe(
    'Reporter URL if housing additional information that may assist the abuse investigator',
  ),
  'intentional?': type('boolean').describe(
    'Do you believe this is intentional abuse by the domain holder?',
  ),
  'proxy?': type('string').describe(
    'The Proxy information required to view the abuse being reported. ie: Specific IP used, or country of IP viewing from',
  ),
  'source?': type('string').describe(
    'The URL or IP where live abuse content is located at. ie: https://www.example.com/bad_stuff/bad.php',
  ),
  'target?': type('string').describe(
    'The brand/company the abuse is targeting. ie: brand name/bank name',
  ),
  'type?': type(
    "'A_RECORD' | 'CHILD_ABUSE' | 'CONTENT' | 'FRAUD_WIRE' | 'IP_BLOCK' | 'MALWARE' | 'NETWORK_ABUSE' | 'PHISHING' | 'SPAM'",
  ).describe('The type of abuse being reported.'),
})

export type AbuseTicketCreate = typeof AbuseTicketCreateSchema.infer

export const AbuseTicketIdSchema = type({
  'u_number?': type('string').describe('Abuse ticket ID'),
  ticketId: 'unknown',
}).describe('The primary key of a newly created abuse ticket')

export type AbuseTicketId = typeof AbuseTicketIdSchema.infer

export const PaginationSchema = type({
  'first?': type('string').describe('Optional link to first list of results'),
  'last?': type('string').describe('Optional link to last list of results'),
  'next?': type('string').describe('Optional link to next list of results'),
  'previous?': type('string').describe('Optional link to previous list of results'),
  'total?': type('number.integer').describe('Number of records available'),
})

export type Pagination = typeof PaginationSchema.infer

export const AbuseTicketListSchema = type({
  'pagination?': PaginationSchema,
  ticketIds: type('string[]').describe('A list of abuse ticket ids originated by this reporter.'),
})

export type AbuseTicketList = typeof AbuseTicketListSchema.infer

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
  ),
  'pathRelated?': type('string').describe(
    'JSONPath referring to the field on the object referenced by `path` containing an error',
  ),
})

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  'stack?': type('string[]').describe(
    'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems.',
  ),
})

export type Error = typeof ErrorSchema.infer

export const getV1AbuseTicketsHandler = defineHandler({
  query: {
    '~standard': type({
      'type?':
        "'A_RECORD' | 'CHILD_ABUSE' | 'CONTENT' | 'FRAUD_WIRE' | 'IP_BLOCK' | 'MALWARE' | 'NETWORK_ABUSE' | 'PHISHING' | 'SPAM'",
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sourceDomainOrIp?': 'string',
      'target?': 'string',
      'createdStart?': 'string',
      'createdEnd?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postV1AbuseTicketsHandler = defineHandler({
  json: { '~standard': AbuseTicketCreateSchema['~standard'] },
})

export const getV1AbuseTicketsTicketIdHandler = defineHandler({
  param: { '~standard': type({ ticketId: 'string' })['~standard'] },
})
