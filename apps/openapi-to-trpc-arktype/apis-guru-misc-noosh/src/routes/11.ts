import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FileResponseVOSchema,
  FileTagResponseVOSchema,
  SpecHTTPStatusVOSchema,
  SpecTypeFieldsListVOSchema,
  SpecVersionPersistVOSchema,
  V1x1InvitedTeamMemberResultsVOSchema,
  V1x1ProperyPOSchema,
  V1x1SpecExpandVOSchema,
} from '../components'

const t = initTRPC.create()

export const _11Router = t.router({
  get11WorkgroupsWorkgroupIdProjectsProjectIdFileTags: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(FileTagResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(FileResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string' }))
    .output(FileResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', file_id: 'string' }))
    .output(FileResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(type({ workgroup_id: 'string', project_id: 'string', spec_id: 'string' }))
    .output(V1x1SpecExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        spec_id: 'string',
        'first_level_custom_fields?': V1x1ProperyPOSchema,
        'header_custom_fields?': V1x1ProperyPOSchema,
        'product_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_1?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_2?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_3?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_4?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_5?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'second_level_custom_fields?': type(V1x1ProperyPOSchema).array().describe(''),
        'sku?': type('string').describe(''),
        'spec_name?': type('string').describe(''),
        'spec_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'versions?': type(SpecVersionPersistVOSchema).array().describe(''),
      }),
    )
    .output(SpecHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      type({
        workgroup_id: 'string',
        project_id: 'string',
        'role_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'team_template_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
      }),
    )
    .output(V1x1InvitedTeamMemberResultsVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(type({ workgroup_id: 'string', spec_type_id: 'string' }))
    .output(SpecTypeFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
