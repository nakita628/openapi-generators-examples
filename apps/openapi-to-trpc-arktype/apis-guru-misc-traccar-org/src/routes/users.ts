import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'administrator?': 'boolean',
        'attributes?': type({}),
        'coordinateFormat?': 'string',
        'deviceLimit?': 'number.integer',
        'deviceReadonly?': 'boolean',
        'disabled?': 'boolean',
        'email?': 'string',
        'expirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
        'latitude?': 'number',
        'limitCommands?': 'boolean',
        'longitude?': 'number',
        'map?': 'string',
        'name?': 'string',
        'password?': 'string',
        'phone?': 'string',
        'poiLayer?': 'string',
        'readonly?': 'boolean',
        'twelveHourFormat?': 'boolean',
        'userLimit?': 'number.integer',
        'zoom?': 'number.integer',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
