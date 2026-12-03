import { t, type UnwrapSchema } from 'elysia'

export const SentryAppInstallationsModel = {
  executeSentryAppInstallationExternalIssueActionParams: t.Object({ uuid: t.String() }),
  executeSentryAppInstallationExternalIssueActionQuery: t.Object({
    expectedExternalIssueUrl: t.Optional(t.String({ format: 'uri', minLength: 1 })),
  }),
  executeSentryAppInstallationExternalIssueActionBody: t.Object({
    groupId: t.String({ description: 'The numeric Sentry issue ID.' }),
    action: t.UnionEnum(['link', 'create'], {
      description: 'The action to perform: `link` or `create`.',
      default: undefined,
    }),
    uri: t.String({ description: "The relative callback URI from the app's issue-link form." }),
  }),
  executeSentryAppInstallationExternalIssueActionResponse200: t.Object({
    id: t.String({ description: 'ID of the external issue link' }),
    issueId: t.String({ description: 'ID of the Sentry issue' }),
    serviceType: t.String({
      description: 'Slug of the custom integration that created the external issue',
    }),
    displayName: t.String({ description: 'Display name of the external issue, such as ABC-123' }),
    webUrl: t.String({ description: 'URL of the external issue' }),
  }),
  executeSentryAppInstallationExternalIssueActionResponse201: t.Object({
    id: t.String({ description: 'ID of the external issue link' }),
    issueId: t.String({ description: 'ID of the Sentry issue' }),
    serviceType: t.String({
      description: 'Slug of the custom integration that created the external issue',
    }),
    displayName: t.String({ description: 'Display name of the external issue, such as ABC-123' }),
    webUrl: t.String({ description: 'URL of the external issue' }),
  }),
  getSentryAppInstallationExternalRequestOptionsParams: t.Object({ uuid: t.String() }),
  getSentryAppInstallationExternalRequestOptionsQuery: t.Object({
    uri: t.String({ minLength: 1 }),
    projectId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    query: t.Optional(t.String({ minLength: 1 })),
    dependentData: t.Optional(t.String({ minLength: 1 })),
  }),
  getSentryAppInstallationExternalRequestOptionsResponse200: t.Object({
    choices: t.Array(t.Array(t.String()), {
      description:
        'Select options returned by the installed app. Each choice is a `[value, label]` pair',
    }),
    defaultValue: t.Optional(
      t.String({
        description: 'Value of the option to select by default, if the app returned one',
      }),
    ),
  }),
  CreateOrUpdateAnExternalIssueParams: t.Object({ uuid: t.String() }),
  CreateOrUpdateAnExternalIssueBody: t.Object({
    issueId: t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the Sentry issue to link the external issue to.',
    }),
    webUrl: t.String({ description: 'The URL of the external service to link the issue to.' }),
    project: t.String({ description: "The external service's project." }),
    identifier: t.String({ description: 'A unique identifier of the external issue.' }),
  }),
  CreateOrUpdateAnExternalIssueResponse200: t.Object({
    id: t.String({ description: 'ID of the external issue link' }),
    issueId: t.String({ description: 'ID of the Sentry issue' }),
    serviceType: t.String({
      description: 'Slug of the custom integration that created the external issue',
    }),
    displayName: t.String({ description: 'Display name of the external issue, such as ABC-123' }),
    webUrl: t.String({ description: 'URL of the external issue' }),
  }),
  DeleteAnExternalIssueParams: t.Object({ uuid: t.String(), external_issue_id: t.String() }),
} as const

export type SentryAppInstallationsModel = {
  [k in keyof typeof SentryAppInstallationsModel]: UnwrapSchema<
    (typeof SentryAppInstallationsModel)[k]
  >
}
