import { Effect, Schema } from 'effect'

export const AbuseTicketSchema = Schema.Struct({
  closed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Is this abuse ticket closed?',
  }),
  closedAt: Schema.String.annotate({ description: 'The date the abuse ticket was closed' }),
  createdAt: Schema.String.annotate({ description: 'The date the abuse ticket was created' }),
  domainIp: Schema.String.annotate({
    description: 'The domain or IP the suspected abuse was reported against',
  }),
  reporter: Schema.String.annotate({
    description: 'The shopper id of the person who reported the suspected abuse',
  }),
  source: Schema.String.annotate({
    description: 'The single URL or IP the suspected abuse was reported against',
  }),
  target: Schema.String.annotate({ description: 'The company the suspected abuse is targeting' }),
  ticketId: Schema.String.annotate({ description: 'Abuse ticket ID' }),
  type: Schema.Literals([
    'A_RECORD',
    'CHILD_ABUSE',
    'CONTENT',
    'FRAUD_WIRE',
    'IP_BLOCK',
    'MALWARE',
    'NETWORK_ABUSE',
    'PHISHING',
    'SPAM',
  ]).annotate({ description: 'The type of abuse being reported' }),
})
  .annotate({ description: 'The associated fields returned, given a unique abuse ticket id' })
  .annotate({ identifier: 'AbuseTicket' })

export type AbuseTicket = Schema.Schema.Type<typeof AbuseTicketSchema>

export const AbuseTicketCreateSchema = Schema.Struct({
  info: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information that may assist the abuse investigator. ie: server logs or email headers/body for SPAM',
    }),
  ),
  infoUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Reporter URL if housing additional information that may assist the abuse investigator',
    }),
  ),
  intentional: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Do you believe this is intentional abuse by the domain holder?',
  }),
  proxy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Proxy information required to view the abuse being reported. ie: Specific IP used, or country of IP viewing from',
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL or IP where live abuse content is located at. ie: https://www.example.com/bad_stuff/bad.php',
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The brand/company the abuse is targeting. ie: brand name/bank name',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'A_RECORD',
      'CHILD_ABUSE',
      'CONTENT',
      'FRAUD_WIRE',
      'IP_BLOCK',
      'MALWARE',
      'NETWORK_ABUSE',
      'PHISHING',
      'SPAM',
    ]).annotate({ description: 'The type of abuse being reported.' }),
  ),
}).annotate({ identifier: 'AbuseTicketCreate' })

export type AbuseTicketCreate = Schema.Schema.Type<typeof AbuseTicketCreateSchema>

export const AbuseTicketIdSchema = Schema.StructWithRest(
  Schema.Struct({
    u_number: Schema.optionalKey(Schema.String.annotate({ description: 'Abuse ticket ID' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['ticketId'].every((key) => key in input)))
  .annotate({ description: 'The primary key of a newly created abuse ticket' })
  .annotate({ identifier: 'AbuseTicketId' })

export type AbuseTicketId = Schema.Schema.Type<typeof AbuseTicketIdSchema>

export const PaginationSchema = Schema.Struct({
  first: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional link to first list of results' }),
  ),
  last: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional link to last list of results' }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional link to next list of results' }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional link to previous list of results' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of records available' }),
  ),
}).annotate({ identifier: 'Pagination' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const AbuseTicketListSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  ticketIds: Schema.Array(Schema.String).annotate({
    description: 'A list of abuse ticket ids originated by this reporter.',
  }),
}).annotate({ identifier: 'AbuseTicketList' })

export type AbuseTicketList = Schema.Schema.Type<typeof AbuseTicketListSchema>

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to the field on the object referenced by `path` containing an error',
    }),
  ),
}).annotate({ identifier: 'ErrorField' })

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  stack: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems.',
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>
