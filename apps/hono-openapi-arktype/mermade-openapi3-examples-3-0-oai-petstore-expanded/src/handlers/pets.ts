import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PetSchema, NewPetSchema, ErrorSchema } from '../components'

export const petsHandler = new Hono()
  .get(
    '/pets',
    describeRoute({
      description:
        'Returns all pets from the system that the user has access to\nNam sed condimentum est. Maecenas tempor sagittis sapien, nec rhoncus sem sagittis sit amet. Aenean at gravida augue, ac iaculis sem. Curabitur odio lorem, ornare eget elementum nec, cursus id lectus. Duis mi turpis, pulvinar ac eros ac, tincidunt varius justo. In hac habitasse platea dictumst. Integer at adipiscing ante, a sagittis ligula. Aenean pharetra tempor ante molestie imperdiet. Vivamus id aliquam diam. Cras quis velit non tortor eleifend sagittis. Praesent at enim pharetra urna volutpat venenatis eget eget mauris. In eleifend fermentum facilisis. Praesent enim enim, gravida ac sodales sed, placerat id erat. Suspendisse lacus dolor, consectetur non augue vel, vehicula interdum libero. Morbi euismod sagittis libero sed lacinia.\n\nSed tempus felis lobortis leo pulvinar rutrum. Nam mattis velit nisl, eu condimentum ligula luctus nec. Phasellus semper velit eget aliquet faucibus. In a mattis elit. Phasellus vel urna viverra, condimentum lorem id, rhoncus nibh. Ut pellentesque posuere elementum. Sed a varius odio. Morbi rhoncus ligula libero, vel eleifend nunc tristique vitae. Fusce et sem dui. Aenean nec scelerisque tortor. Fusce malesuada accumsan magna vel tempus. Quisque mollis felis eu dolor tristique, sit amet auctor felis gravida. Sed libero lorem, molestie sed nisl in, accumsan tempor nisi. Fusce sollicitudin massa ut lacinia mattis. Sed vel eleifend lorem. Pellentesque vitae felis pretium, pulvinar elit eu, euismod sapien.\n',
      operationId: 'findPets',
      responses: {
        '200': {
          description: 'pet response',
          content: { 'application/json': { schema: resolver(type(PetSchema).array()) } },
        },
        default: {
          description: 'unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pets',
    describeRoute({
      description: 'Creates a new pet in the store.  Duplicates are allowed',
      operationId: 'addPet',
      responses: {
        '200': {
          description: 'pet response',
          content: { 'application/json': { schema: resolver(PetSchema) } },
        },
        default: {
          description: 'unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', NewPetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pets/:id',
    describeRoute({
      description:
        'Returns a user based on a single ID, if the user does not have access to the pet',
      operationId: 'find pet by id',
      responses: {
        '200': {
          description: 'pet response',
          content: { 'application/json': { schema: resolver(PetSchema) } },
        },
        default: {
          description: 'unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pets/:id',
    describeRoute({
      description: 'deletes a single pet based on the ID supplied',
      operationId: 'deletePet',
      responses: {
        '204': { description: 'pet deleted' },
        default: {
          description: 'unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
