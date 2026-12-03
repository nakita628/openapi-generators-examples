import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddUserResponseSchema,
  AllowanceSchema,
  ChorelistSchema,
  SuccessSchema,
  UserlistSchema,
  WishlistSchema,
  _201ShareSchema,
} from '../components'

const t = initTRPC.create()

export const kkidRouter = t.router({
  getKkidAllowance: t.procedure
    .input(type({ kidUserId: 'number.integer', 'transactionDays?': 'number.integer' }))
    .output(AllowanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidAllowance: t.procedure
    .input(
      type({
        kidUserId: 'number.integer',
        amount: 'number',
        description: 'string',
        transactionType: type("'Add' | 'Subtract'").describe(
          'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
        ),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidApns: t.procedure
    .input(
      type({
        kidUserId: 'number.integer',
        tool: "'register' | 'subscribe' | 'unsubscribe' | 'send'",
        'token?': 'string',
        'devicename?': 'string',
        'title?': 'string',
        'message?': 'string',
        'badge?': 'number.integer',
        'sound?': 'string',
        'section?':
          "'Chores' | 'Chores-New' | 'Chores-Reminders' | 'Allowance' | 'Allowance-New' | 'WishList'",
        'priority?': "'passive' | 'active' | 'time-sensitive' | 'critical'",
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidChorelist: t.procedure
    .input(
      type({
        'kidUsername?': 'string',
        'day?':
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly'",
        'status?': 'string',
        'blockDash?': 'boolean',
        'optional?': 'boolean',
        'canSteal?': 'boolean',
        'includeCalendar?': 'boolean',
      }),
    )
    .output(ChorelistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidChorelist: t.procedure
    .input(
      type({
        idChoreList: 'number.integer',
        'status?': 'string',
        'stolen?': 'boolean',
        'stolenBy?': 'string',
        'nfcTag?': 'string',
        'notes?': 'string',
        'latitude?': 'number.integer',
        'longitude?': 'number.integer',
        'altitude?': 'number.integer',
        'updatedByAutomation?': 'boolean',
        'whereDay?':
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
        'whereStatus?': 'string',
        'whereName?': 'string',
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidChorelist: t.procedure
    .input(
      type({
        kidUsername: 'string',
        'day?':
          "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Weekly' | 'Today'",
        'nfcTag?': 'string',
        'status?': 'string',
        choreName: 'string',
        'choreDescription?': 'string',
        'choreNumber?': 'number.integer',
        'blockDash?': 'boolean',
        'oneTime?': 'boolean',
        'extraAllowance?': 'number.integer',
        'optional?': 'boolean',
        'reassignable?': 'boolean',
        'canSteal?': 'boolean',
        'startDate?': 'string',
        'notes?': 'string',
        'requireObjectDetection?': 'boolean',
        'objectDetectionTag?': 'string',
        'updatedByAutomation?': 'boolean',
        'aiIcon?': 'string',
        'isCalendar?': 'boolean',
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidChorelist: t.procedure
    .input(type({ idChoreList: 'number.integer' }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidMasteruser: t.procedure
    .input(
      type({
        username: 'string',
        password: 'string',
        email: 'string',
        firstName: 'string',
        lastName: 'string',
      }),
    )
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidShare: t.procedure
    .input(
      type({
        linkUserId: 'string',
        link: "'https://khome.kumpeapps.com/portal/wish-list.php' | 'https://khome.kumpeapps.com/portal/chores-today.php'",
        scope: "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
        'scope2?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
        'scope3?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
        'scope4?': "'WishList' | 'WishListAdmin' | 'Chores' | 'ChoresAdmin'",
      }),
    )
    .output(_201ShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUser: t.procedure
    .input(type({ 'enableBool?': 'boolean' }))
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKkidUserlist: t.procedure
    .input(
      type({
        'isChild?': 'boolean',
        'isActive?': 'boolean',
        'isAdmin?': 'boolean',
        'enableAllowance?': 'boolean',
        'enableChores?': 'boolean',
        'userID?': 'number.integer',
        'username?': 'string',
        'email?': 'string',
      }),
    )
    .output(UserlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidUserlist: t.procedure
    .input(
      type({
        userID: 'number.integer',
        username: 'string',
        email: 'string',
        firstName: 'string',
        lastName: 'string',
        'emoji?': 'string',
        'tmdbKey?': 'string',
        'enableWishList?': 'boolean',
        'enableChores?': 'boolean',
        'enableAllowance?': 'boolean',
        'enableAdmin?': 'boolean',
        'enableTmdb?': 'boolean',
        'enableObjectDetection?': 'boolean',
      }),
    )
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidUserlist: t.procedure
    .input(
      type({
        username: 'string',
        password: 'string',
        email: 'string',
        firstName: 'string',
        lastName: 'string',
      }),
    )
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidUserlist: t.procedure.input(type({ userID: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKkidWishlist: t.procedure
    .input(type({ 'kidUserId?': 'number.integer' }))
    .output(WishlistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKkidWishlist: t.procedure
    .input(
      type({
        wishId: 'number.integer',
        'title?': 'string',
        'description?': 'string',
        'priority?': 'number.integer',
        'link?': 'string',
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKkidWishlist: t.procedure
    .input(
      type({
        kidUserId: 'number.integer',
        title: 'string',
        'description?': 'string',
        'priority?': 'number.integer',
        'link?': 'string',
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKkidWishlist: t.procedure
    .input(type({ wishId: 'number.integer' }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
