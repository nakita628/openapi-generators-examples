import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExAppConfigSchema,
  ExAppConfigValueSchema,
  ExAppPreferenceSchema,
  FileActionSchema,
  InitialStateSchema,
  NotificationSchema,
  OCSMetaSchema,
  OccCommandSchema,
  ScriptSchema,
  StyleSchema,
  TalkBotSchema,
  TaskProcessingProviderSchema,
  TopMenuSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsAppApiApiV1Log: t.procedure
    .input(
      type({
        level: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)'),
        message: type('string').describe('Message to log'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1Users: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'string[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsAppApiAppsStatusAppId: t.procedure
    .input(
      type({
        appId: 'string',
        progress: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Initialization progress in percent (0-100)'),
        'error?': type('string').describe('Error message in case the initialization failed'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsAppApiExAppStatus: t.procedure
    .input(
      type({
        progress: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Initialization progress in percent (0-100)'),
        'error?': type('string').describe('Error message in case the initialization failed'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiExAppState: t.procedure
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute: t.procedure
    .input(type({ url: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ absolute_url: 'string' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppConfig: t.procedure
    .input(
      type({
        configKey: type('string').describe('Configuration key'),
        configValue: type({}).describe('Configuration value'),
        'sensitive?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1ExAppConfig: t.procedure
    .input(type({ 'configKeys[]': 'string[]' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValues: t.procedure
    .input(type({ configKeys: type('string[]').describe('Configuration keys to retrieve') }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ExAppConfigValueSchema).array() }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppPreference: t.procedure
    .input(
      type({
        configKey: type('string').describe('Preference key'),
        configValue: type({}).describe('Preference value'),
        'sensitive?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Whether the value is sensitive and should be stored encrypted (1) or not (0)'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1ExAppPreference: t.procedure
    .input(type({ 'configKeys[]': 'string[]' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValues: t.procedure
    .input(type({ configKeys: type('string[]').describe('Preference keys to retrieve') }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ExAppConfigValueSchema).array() }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1Notification: t.procedure
    .input(type({ params: type({ '[string]': type({}) }).describe('Notification parameters') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: NotificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: OccCommandSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(
      type({
        name: type('string').describe('Name of the command'),
        description: type('string').describe('Description of the command'),
        execute_handler: type('string').describe(
          'Handler route called when the command is executed',
        ),
        'hidden?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Whether the command is hidden from the command list (1) or not (0)'),
        'arguments?': type(type({})).array().describe('Command argument definitions'),
        'options?': type(type({})).array().describe('Command option definitions'),
        'usages?': type(type({})).array().describe('Example usages of the command'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1TalkBot: t.procedure
    .input(
      type({
        name: type('string').describe('Bot display name'),
        route: type('string').describe('ExApp route that receives bot messages'),
        description: type('string').describe('Description of the bot'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: TalkBotSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1TalkBot: t.procedure
    .input(type({ route: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute: t.procedure
    .input(type({ appId: 'string', route: type('string').and(/^.+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: FileActionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(
      type({
        name: type('string').describe('Unique name of the action'),
        displayName: type('string').describe('Human-readable display name'),
        actionHandler: type('string').describe('Handler route called when the action is triggered'),
        'icon?': type('string').describe('Icon to display next to the action'),
        'mime?': type('string').describe('Mimetype the action applies to'),
        'permissions?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Required permissions on the file'),
        'order?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Ordering of the action in the menu'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenu: t.procedure
    .input(
      type({
        name: type('string').describe('Unique name of the action'),
        displayName: type('string').describe('Human-readable display name'),
        actionHandler: type('string').describe('Handler route called when the action is triggered'),
        'icon?': type('string').describe('Icon to display next to the action'),
        'mime?': type('string').describe('Mimetype the action applies to'),
        'permissions?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Required permissions on the file'),
        'order?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Ordering of the action in the menu'),
        'defaultAction?': type('string').describe(
          "Whether this is the default action: one of '', 'default' or 'hidden'",
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: TopMenuSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(
      type({
        name: type('string').describe('Unique name of the menu entry'),
        displayName: type('string').describe('Human-readable display name'),
        'icon?': type('string').describe('Icon to display for the menu entry'),
        'adminRequired?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Whether the entry is only visible to admins (1) or to everyone (0)'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(type({ type: 'string', name: 'string', key: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: InitialStateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(
      type({
        type: type('string').describe('Page type the initial state belongs to'),
        name: type('string').describe('Name of the page'),
        key: type('string').describe('Initial state key'),
        value: type({ '[string]': type({}) }).describe('Initial state value'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(type({ type: 'string', name: 'string', key: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(type({ type: 'string', name: 'string', path: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ScriptSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(
      type({
        type: type('string').describe('Page type the script belongs to'),
        name: type('string').describe('Name of the page'),
        path: type('string').describe('Path to the script file inside the ExApp'),
        'afterAppId?': type('string').describe('Load the script after the script of this app'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(type({ type: 'string', name: 'string', path: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(type({ type: 'string', name: 'string', path: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: StyleSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(
      type({
        type: type('string').describe('Page type the style belongs to'),
        name: type('string').describe('Name of the page'),
        path: type('string').describe('Path to the style file inside the ExApp'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(type({ type: 'string', name: 'string', path: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(type({ formId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(
      type({
        formScheme: type({ '[string]': type({}) }).describe('Declarative settings form scheme'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(type({ formId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(
      type({
        provider: type({ '[string]': type({}) }).describe('Task Processing provider definition'),
        'customTaskType?': type(type({ '[string]': type({}) }))
          .or('null')
          .describe('Custom task type definition, or null'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(type({ name: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1SetupCheck: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1SetupCheck: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
