import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AssetFaceUpdateDtoSchema,
  BulkIdResponseDtoSchema,
  MergePersonDtoSchema,
  PeopleDeleteDtoSchema,
  PeopleResponseDtoSchema,
  PeopleUpdateDtoSchema,
  PeopleUsersUpsertDtoSchema,
  PersonCreateDtoSchema,
  PersonDeleteDtoSchema,
  PersonResponseDtoSchema,
  PersonStatisticsResponseDtoSchema,
  PersonUpdateDtoSchema,
  PersonUserRoleSchema,
  PersonUsersDeleteDtoSchema,
  PersonUsersResponseDtoSchema,
  SharingDirectionSchema,
} from '../components'

export const peopleHandler = new Hono()
  .get(
    '/people',
    describeRoute({
      description: 'Retrieve a list of all people.',
      operationId: 'getAllPeople',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PeopleResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get all people',
      tags: ['People'],
    }),
    validator(
      'query',
      type({
        'closestAssetId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'closestPersonId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9007199254740991'),
        'sharedById?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'sharedWithId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'withHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/people',
    describeRoute({
      description: 'Bulk update multiple people at once.',
      operationId: 'updatePeople',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BulkIdResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update people',
      tags: ['People'],
    }),
    validator('json', PeopleUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/people',
    describeRoute({
      description: 'Create a new person that can have multiple faces assigned to them.',
      operationId: 'createPerson',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PersonResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a person',
      tags: ['People'],
    }),
    validator('json', PersonCreateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/people',
    describeRoute({
      description: 'Bulk delete a list of people at once.',
      operationId: 'deletePeople',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete people',
      tags: ['People'],
    }),
    validator('json', PeopleDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/people/merge',
    describeRoute({
      description:
        'Merge an ordered list of people together into a single person. The final name and birth date are always the first defined value, following the order. Also automatically merges people for other users in the cluster group, skipping people that would result in overriding a previously set name or birth date.',
      operationId: 'mergePeople',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BulkIdResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Merge people',
      tags: ['People'],
    }),
    validator('json', MergePersonDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/users',
    describeRoute({
      description: 'Retrieve a list of users and the people to which they have been given access',
      operationId: 'getUsersForPeople',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonUsersResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get people access',
      tags: ['People'],
    }),
    validator(
      'query',
      type({
        'direction?': SharingDirectionSchema,
        'personId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'role?': PersonUserRoleSchema,
        'sharedById?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'sharedWithId?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/people/users',
    describeRoute({
      description: 'Give users access to people',
      operationId: 'upsertPeopleUsers',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Upsert user access',
      tags: ['People'],
    }),
    validator('json', PeopleUsersUpsertDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/people/users',
    describeRoute({
      description: 'Remove user access to people',
      operationId: 'removeUsersFromPeople',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Remove users from people',
      tags: ['People'],
    }),
    validator('json', PersonUsersDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id',
    describeRoute({
      description: 'Retrieve a person by id.',
      operationId: 'getPerson',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get a person',
      tags: ['People'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/people/:id',
    describeRoute({
      description: 'Update an individual person.',
      operationId: 'updatePerson',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update person',
      tags: ['People'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('json', PersonUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/people/:id',
    describeRoute({
      description: 'Delete an individual person.',
      operationId: 'deletePerson',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete person',
      tags: ['People'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('json', PersonDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/people/:id/merge',
    describeRoute({
      deprecated: true,
      description: 'Merge a list of people into the person specified in the path parameter.',
      operationId: 'mergePersonLegacy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(BulkIdResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Merge people',
      tags: ['People', 'Deprecated'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('json', MergePersonDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/people/:id/reassign',
    describeRoute({
      description: 'Bulk reassign a list of faces to a different person.',
      operationId: 'reassignFaces',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(PersonResponseDtoSchema).array()) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Reassign faces',
      tags: ['People'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('json', AssetFaceUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id/statistics',
    describeRoute({
      description: 'Retrieve statistics about a specific person.',
      operationId: 'getPersonStatistics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonStatisticsResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get person statistics',
      tags: ['People'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id/thumbnail',
    describeRoute({
      description: 'Retrieve the thumbnail file for a person.',
      operationId: 'getPersonThumbnail',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get person thumbnail',
      tags: ['People'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
