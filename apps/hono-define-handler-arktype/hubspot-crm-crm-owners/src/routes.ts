import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token used as a cursor for pagination, indicating the position after the last item on the current page.',
  ),
  'link?': type('string').describe('A string containing the URL link to the next page of results.'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const PublicTeamSchema = type({
  id: type('string').describe('The unique identifier for the team, represented as a string.'),
  name: type('string').describe('The name of the team, represented as a string.'),
  primary: type('boolean').describe('A boolean indicating whether this team is the primary team.'),
})

export type PublicTeam = typeof PublicTeamSchema.infer

export const PublicOwnerSchema = type({
  archived: type('boolean').describe('Indicates whether the owner is archived.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the owner was created.'),
  'email?': type('string').describe('The email address of the owner.'),
  'firstName?': type('string').describe('The first name of the owner.'),
  id: type('string').describe('The unique identifier of the owner.'),
  'lastName?': type('string').describe('The last name of the owner.'),
  'teams?': type(PublicTeamSchema)
    .array()
    .describe(
      'An array of teams associated with the owner, where each team is represented by a PublicTeam object.',
    ),
  type: type("'PERSON' | 'QUEUE'").describe(
    'The type of the owner, which can be either PERSON or QUEUE.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the owner was last updated.'),
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user ID of the owner.',
  ),
  'userIdIncludingInactive?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The user ID of the owner, including inactive users.'),
})

export type PublicOwner = typeof PublicOwnerSchema.infer

export const CollectionResponsePublicOwnerForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicOwnerSchema)
    .array()
    .describe(
      'An array of PublicOwner objects, each representing an individual owner with their specific details.',
    ),
})

export type CollectionResponsePublicOwnerForwardPaging =
  typeof CollectionResponsePublicOwnerForwardPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        automation: '',
        'crm.objects.owners.read': '',
        'crm.pipelines.approval.read': '',
        'crm.pipelines.governance.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    automation: { portal: ['public', 'private'], developer: false },
    'crm.objects.owners.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: true,
    },
    'crm.pipelines.approval.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.governance.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmOwners202609Handler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'email?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicOwnerForwardPagingSchema['~standard'] },
})

export const getCrmOwners202609OwnerIdHandler = defineHandler({
  param: {
    '~standard': type({
      ownerId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idProperty?': "'id' | 'userId'",
    })['~standard'],
  },
  response: { '~standard': PublicOwnerSchema['~standard'] },
})
