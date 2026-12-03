import { Type, type Static } from 'typebox'

export const AbuseTicketSchema = Type.Object(
  {
    closed: Type.Optional(
      Type.Boolean({ description: 'Is this abuse ticket closed?', default: false }),
    ),
    closedAt: Type.String({ description: 'The date the abuse ticket was closed' }),
    createdAt: Type.String({ description: 'The date the abuse ticket was created' }),
    domainIp: Type.String({
      description: 'The domain or IP the suspected abuse was reported against',
    }),
    reporter: Type.String({
      description: 'The shopper id of the person who reported the suspected abuse',
    }),
    source: Type.String({
      description: 'The single URL or IP the suspected abuse was reported against',
    }),
    target: Type.String({ description: 'The company the suspected abuse is targeting' }),
    ticketId: Type.String({ description: 'Abuse ticket ID' }),
    type: Type.Union(
      [
        Type.Literal('A_RECORD'),
        Type.Literal('CHILD_ABUSE'),
        Type.Literal('CONTENT'),
        Type.Literal('FRAUD_WIRE'),
        Type.Literal('IP_BLOCK'),
        Type.Literal('MALWARE'),
        Type.Literal('NETWORK_ABUSE'),
        Type.Literal('PHISHING'),
        Type.Literal('SPAM'),
      ],
      { description: 'The type of abuse being reported' },
    ),
  },
  {
    ref: 'AbuseTicket',
    description: 'The associated fields returned, given a unique abuse ticket id',
  },
)

export type AbuseTicket = Static<typeof AbuseTicketSchema>

export const AbuseTicketCreateSchema = Type.Object(
  {
    info: Type.Optional(
      Type.String({
        description:
          'Additional information that may assist the abuse investigator. ie: server logs or email headers/body for SPAM',
      }),
    ),
    infoUrl: Type.Optional(
      Type.String({
        description:
          'Reporter URL if housing additional information that may assist the abuse investigator',
      }),
    ),
    intentional: Type.Optional(
      Type.Boolean({
        description: 'Do you believe this is intentional abuse by the domain holder?',
        default: false,
      }),
    ),
    proxy: Type.Optional(
      Type.String({
        description:
          'The Proxy information required to view the abuse being reported. ie: Specific IP used, or country of IP viewing from',
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'The URL or IP where live abuse content is located at. ie: https://www.example.com/bad_stuff/bad.php',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'The brand/company the abuse is targeting. ie: brand name/bank name',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('A_RECORD'),
          Type.Literal('CHILD_ABUSE'),
          Type.Literal('CONTENT'),
          Type.Literal('FRAUD_WIRE'),
          Type.Literal('IP_BLOCK'),
          Type.Literal('MALWARE'),
          Type.Literal('NETWORK_ABUSE'),
          Type.Literal('PHISHING'),
          Type.Literal('SPAM'),
        ],
        { description: 'The type of abuse being reported.' },
      ),
    ),
  },
  { ref: 'AbuseTicketCreate' },
)

export type AbuseTicketCreate = Static<typeof AbuseTicketCreateSchema>

export const AbuseTicketIdSchema = Type.Object(
  {
    u_number: Type.Optional(Type.String({ description: 'Abuse ticket ID' })),
    ticketId: Type.Unknown(),
  },
  { ref: 'AbuseTicketId', description: 'The primary key of a newly created abuse ticket' },
)

export type AbuseTicketId = Static<typeof AbuseTicketIdSchema>

export const PaginationSchema = Type.Object(
  {
    first: Type.Optional(Type.String({ description: 'Optional link to first list of results' })),
    last: Type.Optional(Type.String({ description: 'Optional link to last list of results' })),
    next: Type.Optional(Type.String({ description: 'Optional link to next list of results' })),
    previous: Type.Optional(
      Type.String({ description: 'Optional link to previous list of results' }),
    ),
    total: Type.Optional(Type.Integer({ description: 'Number of records available' })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const AbuseTicketListSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    ticketIds: Type.Array(Type.String(), {
      description: 'A list of abuse ticket ids originated by this reporter.',
    }),
  },
  { ref: 'AbuseTicketList' },
)

export type AbuseTicketList = Static<typeof AbuseTicketListSchema>

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description:
        '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
    }),
    pathRelated: Type.Optional(
      Type.String({
        description:
          'JSONPath referring to the field on the object referenced by `path` containing an error',
      }),
    ),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    stack: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems.',
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>
