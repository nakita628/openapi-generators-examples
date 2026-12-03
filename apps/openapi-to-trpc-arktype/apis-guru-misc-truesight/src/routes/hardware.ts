import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  postHardwareActionsDeviceIdCollectNow: t.procedure
    .input(
      type({
        deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        monitorClass: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRediscover: t.procedure
    .input(type({ deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdReinitialize: t.procedure
    .input(
      type({
        deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'resetAlertActions?': type('0 | 1').describe(
          'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
        ),
        'resetAlertAfterNTimes?': type('0 | 1').describe(
          'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
        ),
        'resetDebugMode?': type('0 | 1').describe(
          'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
        ),
        'resetDiscoveryAndPollingIntervals?': type('0 | 1').describe(
          'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
        ),
        'resetJavaSettings?': type('0 | 1').describe(
          'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
        ),
        'resetOtherAlertSettings?': type('0 | 1').describe(
          'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
        ),
        'resetRemovedPausedObjectList?': type('0 | 1').describe(
          'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
        ),
        'resetReportSettings?': type('0 | 1').describe(
          'When set to <em>1</em>, clears the report schedule.',
        ),
        'resetThresholds?': type('0 | 1').describe(
          'When set to <em>1</em>, resets all thresholds.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRemove: t.procedure
    .input(
      type({
        deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        monitorClass: 'string',
        monitorSid: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdResetErrorCount: t.procedure
    .input(
      type({
        deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        monitorClass: 'string',
        monitorSid: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplications: t.procedure
    .input(
      type({
        'page?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplicationsApplicationId: t.procedure
    .input(type({ applicationId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDeviceMonitorsDeviceId: t.procedure
    .input(type({ deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevices: t.procedure
    .input(
      type({
        'page?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesSummary: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHardwareDevicesDeviceId: t.procedure
    .input(type({ deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdAgent: t.procedure
    .input(type({ deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdAgentDevices: t.procedure
    .input(type({ deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdParameterHistory: t.procedure
    .input(
      type({
        deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        parameterName: 'string',
        monitorType: 'string',
        'from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'monitorSid?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareEnergyUsageDeviceId: t.procedure
    .input(
      type({
        deviceId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rollPeriod?': "'ONE_DAY' | 'ONE_WEEK' | 'ONE_MONTH' | 'SIX_MONTHS' | 'ONE_YEAR'",
        'basis?': "'MONTHLY' | 'DAILY' | 'HOURLY'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroups: t.procedure
    .input(
      type({
        'page?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroupsGroupId: t.procedure.input(type({ groupId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putHardwareGroupsGroupId: t.procedure
    .input(
      type({
        groupId: 'string',
        'co2Emission?': type('number').describe(
          'Updates the CO<sub>2</sub> emission (unit: kg/kWh).',
        ),
        'energyCost?': type('number').describe('Updates the electricity rate (unit: $/kWh).'),
        'groupNameFilter?': type('string').describe(
          'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHeatingMarginDevices: t.procedure
    .input(
      type({
        'covered?': 'boolean',
        'page?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHistory: t.procedure
    .input(
      type({
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
        'from?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareSearchDevices: t.procedure
    .input(
      type({
        searchTerms: 'string',
        'groupId?': 'string',
        'applicationId?': 'string',
        'serviceId?': 'string',
        'page?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServices: t.procedure
    .input(
      type({
        'page?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'direction?': "'asc' | 'desc'",
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServicesServiceId: t.procedure.input(type({ serviceId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
