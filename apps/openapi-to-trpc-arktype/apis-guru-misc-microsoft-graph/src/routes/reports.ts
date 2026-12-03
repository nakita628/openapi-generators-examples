import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphArchivedPrintJobSchema,
  MicrosoftGraphAttackSimulationRepeatOffenderSchema,
  MicrosoftGraphAttackSimulationSimulationUserCoverageSchema,
  MicrosoftGraphAttackSimulationTrainingUserCoverageSchema,
  MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema,
  MicrosoftGraphPrintUsageByPrinterSchema,
  MicrosoftGraphPrintUsageByUserCollectionResponseSchema,
  MicrosoftGraphPrintUsageByUserSchema,
  MicrosoftGraphReportRootSchema,
  MicrosoftGraphReportSchema,
  MicrosoftGraphSecurityReportsRootSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      type({
        '$select?': type(
          "'dailyPrintUsageByPrinter' | 'dailyPrintUsageByUser' | 'monthlyPrintUsageByPrinter' | 'monthlyPrintUsageByUser' | 'security'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'dailyPrintUsageByPrinter' | 'dailyPrintUsageByUser' | 'monthlyPrintUsageByPrinter' | 'monthlyPrintUsageByUser' | 'security'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphReportRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReports: t.procedure
    .input(MicrosoftGraphReportRootSchema)
    .output(MicrosoftGraphReportRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinter: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'completedBlackAndWhiteJobCount' | 'completedBlackAndWhiteJobCount desc' | 'completedColorJobCount' | 'completedColorJobCount desc' | 'incompleteJobCount' | 'incompleteJobCount desc' | 'usageDate' | 'usageDate desc' | 'printerId' | 'printerId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'printerId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsDailyPrintUsageByPrinter: t.procedure
    .input(MicrosoftGraphPrintUsageByPrinterSchema)
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinterCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      type({
        'printUsageByPrinter-id': 'string',
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'printerId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(type({ 'printUsageByPrinter-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsDailyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      type({ 'printUsageByPrinter-id': 'string', body: MicrosoftGraphPrintUsageByPrinterSchema }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUser: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'completedBlackAndWhiteJobCount' | 'completedBlackAndWhiteJobCount desc' | 'completedColorJobCount' | 'completedColorJobCount desc' | 'incompleteJobCount' | 'incompleteJobCount desc' | 'usageDate' | 'usageDate desc' | 'userPrincipalName' | 'userPrincipalName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsDailyPrintUsageByUser: t.procedure
    .input(MicrosoftGraphPrintUsageByUserSchema)
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUserCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      type({
        'printUsageByUser-id': 'string',
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(type({ 'printUsageByUser-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsDailyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(type({ 'printUsageByUser-id': 'string', body: MicrosoftGraphPrintUsageByUserSchema }))
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphDeviceConfigurationDeviceActivity: t.procedure
    .output(type(MicrosoftGraphReportSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphDeviceConfigurationUserActivity: t.procedure
    .output(type(MicrosoftGraphReportSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailActivityUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageAppsUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetEmailAppUsageVersionsUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetGroupArchivedPrintJobsGroupIdGroupIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        type({
          groupId: 'string',
          startDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          endDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphArchivedPrintJobSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetM365AppPlatformUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetM365AppUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageMailboxCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageQuotaStatusMailboxCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetMailboxUsageStoragePeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActivationCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMicrosoftGraphGetOffice365ActivationsUserCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMicrosoftGraphGetOffice365ActivationsUserDetail: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportsMicrosoftGraphGetOffice365ActiveUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActiveUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ActiveUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityFileCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityGroupCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365GroupsActivityStoragePeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOffice365ServicesUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityFileCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveActivityUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageAccountDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageFileCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetOneDriveUsageStoragePeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetPrinterArchivedPrintJobsPrinterIdPrinterIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        type({
          printerId: 'string',
          startDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          endDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphArchivedPrintJobSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetSharePointActivityFileCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityPagesPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointActivityUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageFileCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsagePagesPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageSiteCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSharePointSiteUsageStoragePeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessActivityUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageDistributionUserCountsPeriodPeriod:
    t.procedure.input(type({ period: 'string' })).query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityMinuteCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessOrganizerActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityMinuteCountsPeriodPeriod:
    t.procedure.input(type({ period: 'string' })).query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessParticipantActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityMinuteCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetSkypeForBusinessPeerToPeerActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageDistributionUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetTeamsUserActivityUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetUserArchivedPrintJobsUserIdUserIdStartDateTimeStartDateTimeEndDateTimeEndDateTime:
    t.procedure
      .input(
        type({
          userId: 'string',
          startDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          endDateTime: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).and(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ).or('null'),
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphArchivedPrintJobSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphGetYammerActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerActivityUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageDistributionUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerDeviceUsageUserDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityDetailDateDate: t.procedure
    .input(
      type({
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityDetailPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphGetYammerGroupsActivityGroupCountsPeriodPeriod: t.procedure
    .input(type({ period: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetails: t.procedure
    .output(type(MicrosoftGraphReportSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentFailureDetailsSkipSkipTopTopFilterFilterSkipTokenSkipToken:
    t.procedure
      .input(
        type({
          skip: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          top: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647 | null',
          filter: 'string | null',
          skipToken: 'string | null',
        }),
      )
      .output(type(MicrosoftGraphReportSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailures: t.procedure
    .output(type(MicrosoftGraphReportSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMicrosoftGraphManagedDeviceEnrollmentTopFailuresPeriodPeriod: t.procedure
    .input(type({ period: 'string | null' }))
    .output(type(MicrosoftGraphReportSchema).or(type(type({})).or('null')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinter: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'completedBlackAndWhiteJobCount' | 'completedBlackAndWhiteJobCount desc' | 'completedColorJobCount' | 'completedColorJobCount desc' | 'incompleteJobCount' | 'incompleteJobCount desc' | 'usageDate' | 'usageDate desc' | 'printerId' | 'printerId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'printerId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMonthlyPrintUsageByPrinter: t.procedure
    .input(MicrosoftGraphPrintUsageByPrinterSchema)
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinterCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      type({
        'printUsageByPrinter-id': 'string',
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'printerId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(type({ 'printUsageByPrinter-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsMonthlyPrintUsageByPrinterPrintUsageByPrinterId: t.procedure
    .input(
      type({ 'printUsageByPrinter-id': 'string', body: MicrosoftGraphPrintUsageByPrinterSchema }),
    )
    .output(MicrosoftGraphPrintUsageByPrinterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUser: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'completedBlackAndWhiteJobCount' | 'completedBlackAndWhiteJobCount desc' | 'completedColorJobCount' | 'completedColorJobCount desc' | 'incompleteJobCount' | 'incompleteJobCount desc' | 'usageDate' | 'usageDate desc' | 'userPrincipalName' | 'userPrincipalName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportsMonthlyPrintUsageByUser: t.procedure
    .input(MicrosoftGraphPrintUsageByUserSchema)
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUserCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(
      type({
        'printUsageByUser-id': 'string',
        '$select?': type(
          "'id' | 'completedBlackAndWhiteJobCount' | 'completedColorJobCount' | 'incompleteJobCount' | 'usageDate' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(type({ 'printUsageByUser-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportsMonthlyPrintUsageByUserPrintUsageByUserId: t.procedure
    .input(type({ 'printUsageByUser-id': 'string', body: MicrosoftGraphPrintUsageByUserSchema }))
    .output(MicrosoftGraphPrintUsageByUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurity: t.procedure
    .input(
      type({
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSecurityReportsRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportsSecurity: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchReportsSecurity: t.procedure
    .input(MicrosoftGraphSecurityReportsRootSchema)
    .output(MicrosoftGraphSecurityReportsRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationRepeatOffenders: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphAttackSimulationRepeatOffenderSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationSimulationUserCoverage: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphAttackSimulationSimulationUserCoverageSchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsSecurityMicrosoftGraphGetAttackSimulationTrainingUserCoverage: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphAttackSimulationTrainingUserCoverageSchema).or(
              type(type({})).or('null'),
            ),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
