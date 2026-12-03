import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getActionNotificationExportResultsKey() {
  return ['action_notification_export_results'] as const
}

export function getActionNotificationExportsKey() {
  return ['action_notification_exports'] as const
}

export function getActionWebhookFailuresKey() {
  return ['action_webhook_failures'] as const
}

export function getApiKeyKey() {
  return ['api_key'] as const
}

export function getApiKeysKey() {
  return ['api_keys'] as const
}

export function getAppsKey() {
  return ['apps'] as const
}

export function getAs2IncomingMessagesKey() {
  return ['as2_incoming_messages'] as const
}

export function getAs2OutgoingMessagesKey() {
  return ['as2_outgoing_messages'] as const
}

export function getAs2PartnersKey() {
  return ['as2_partners'] as const
}

export function getAs2StationsKey() {
  return ['as2_stations'] as const
}

export function getAutomationRunsKey() {
  return ['automation_runs'] as const
}

export function getAutomationsKey() {
  return ['automations'] as const
}

export function getBandwidthSnapshotsKey() {
  return ['bandwidth_snapshots'] as const
}

export function getBehaviorsKey() {
  return ['behaviors'] as const
}

export function getBundleDownloadsKey() {
  return ['bundle_downloads'] as const
}

export function getBundleNotificationsKey() {
  return ['bundle_notifications'] as const
}

export function getBundleRecipientsKey() {
  return ['bundle_recipients'] as const
}

export function getBundleRegistrationsKey() {
  return ['bundle_registrations'] as const
}

export function getBundlesKey() {
  return ['bundles'] as const
}

export function getClickwrapsKey() {
  return ['clickwraps'] as const
}

export function getDnsRecordsKey() {
  return ['dns_records'] as const
}

export function getExternalEventsKey() {
  return ['external_events'] as const
}

export function getFileActionsKey() {
  return ['file_actions'] as const
}

export function getFileCommentReactionsKey() {
  return ['file_comment_reactions'] as const
}

export function getFileCommentsKey() {
  return ['file_comments'] as const
}

export function getFileMigrationsKey() {
  return ['file_migrations'] as const
}

export function getFilesKey() {
  return ['files'] as const
}

export function getFoldersKey() {
  return ['folders'] as const
}

export function getFormFieldSetsKey() {
  return ['form_field_sets'] as const
}

export function getGroupUsersKey() {
  return ['group_users'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getHistoryKey() {
  return ['history'] as const
}

export function getHistoryExportResultsKey() {
  return ['history_export_results'] as const
}

export function getHistoryExportsKey() {
  return ['history_exports'] as const
}

export function getInboxRecipientsKey() {
  return ['inbox_recipients'] as const
}

export function getInboxRegistrationsKey() {
  return ['inbox_registrations'] as const
}

export function getInboxUploadsKey() {
  return ['inbox_uploads'] as const
}

export function getInvoicesKey() {
  return ['invoices'] as const
}

export function getIpAddressesKey() {
  return ['ip_addresses'] as const
}

export function getLocksKey() {
  return ['locks'] as const
}

export function getMessageCommentReactionsKey() {
  return ['message_comment_reactions'] as const
}

export function getMessageCommentsKey() {
  return ['message_comments'] as const
}

export function getMessageReactionsKey() {
  return ['message_reactions'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getPermissionsKey() {
  return ['permissions'] as const
}

export function getPrioritiesKey() {
  return ['priorities'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getPublicKeysKey() {
  return ['public_keys'] as const
}

export function getRemoteBandwidthSnapshotsKey() {
  return ['remote_bandwidth_snapshots'] as const
}

export function getRemoteServersKey() {
  return ['remote_servers'] as const
}

export function getRequestsKey() {
  return ['requests'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getSettingsChangesKey() {
  return ['settings_changes'] as const
}

export function getSftpHostKeysKey() {
  return ['sftp_host_keys'] as const
}

export function getSiteKey() {
  return ['site'] as const
}

export function getSsoStrategiesKey() {
  return ['sso_strategies'] as const
}

export function getStylesKey() {
  return ['styles'] as const
}

export function getUsageDailySnapshotsKey() {
  return ['usage_daily_snapshots'] as const
}

export function getUsageSnapshotsKey() {
  return ['usage_snapshots'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUserCipherUsesKey() {
  return ['user_cipher_uses'] as const
}

export function getUserRequestsKey() {
  return ['user_requests'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhookTestsKey() {
  return ['webhook_tests'] as const
}

export function getActionNotificationExportResultsQueryKey(
  options: Parameters<typeof client.action_notification_export_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'action_notification_export_results',
    '/action_notification_export_results',
    keyArgs,
  ] as const
}

export function getActionNotificationExportResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.action_notification_export_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action_notification_export_results.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.action_notification_export_results.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.action_notification_export_results.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionNotificationExportResultsQueryKey>
  >({
    queryKey: getActionNotificationExportResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.action_notification_export_results.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createActionNotificationExportResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.action_notification_export_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.action_notification_export_results.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.action_notification_export_results.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionNotificationExportResultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.action_notification_export_results.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionNotificationExportResultsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionNotificationExportsMutationKey() {
  return ['action_notification_exports', '/action_notification_exports', 'POST'] as const
}

export function getPostActionNotificationExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.action_notification_exports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.action_notification_exports.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.action_notification_exports.post>[0]
      options?: Parameters<typeof client.action_notification_exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionNotificationExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action_notification_exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionNotificationExports<
  TError = Exclude<
    Awaited<ReturnType<typeof client.action_notification_exports.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.action_notification_exports.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.action_notification_exports.post>[0]
            options?: Parameters<typeof client.action_notification_exports.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionNotificationExportsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getActionNotificationExportsIdQueryKey(
  params: Parameters<typeof client.action_notification_exports>[0],
) {
  return ['action_notification_exports', '/action_notification_exports/{id}', params] as const
}

export function getActionNotificationExportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.action_notification_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.action_notification_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.action_notification_exports>[0],
  options?: Parameters<ReturnType<typeof client.action_notification_exports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.action_notification_exports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionNotificationExportsIdQueryKey>
  >({
    queryKey: getActionNotificationExportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .action_notification_exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createActionNotificationExportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.action_notification_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.action_notification_exports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.action_notification_exports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.action_notification_exports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionNotificationExportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.action_notification_exports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getActionNotificationExportsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostActionWebhookFailuresIdRetryMutationKey() {
  return ['action_webhook_failures', '/action_webhook_failures/{id}/retry', 'POST'] as const
}

export function getPostActionWebhookFailuresIdRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.action_webhook_failures>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.action_webhook_failures>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.action_webhook_failures>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.action_webhook_failures>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.action_webhook_failures>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionWebhookFailuresIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.action_webhook_failures(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostActionWebhookFailuresIdRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.action_webhook_failures>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.action_webhook_failures>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.action_webhook_failures>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.action_webhook_failures>['retry']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.action_webhook_failures>['retry']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionWebhookFailuresIdRetryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiKeyQueryKey() {
  return ['api_key', '/api_key'] as const
}

export function getApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.get>>['error'], null>,
>(options?: Parameters<typeof client.api_key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeyQueryKey>
  >({
    queryKey: getApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_key.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api_key.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_key.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiKeyMutationKey() {
  return ['api_key', '/api_key', 'DELETE'] as const
}

export function getDeleteApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_key.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api_key.delete>[0]
      options?: Parameters<typeof client.api_key.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_key.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api_key.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api_key.delete>[0]
            options?: Parameters<typeof client.api_key.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiKeyMutationKey() {
  return ['api_key', '/api_key', 'PATCH'] as const
}

export function getPatchApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_key.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_key.patch>[0]
      options?: Parameters<typeof client.api_key.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_key.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.api_key.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api_key.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api_key.patch>[0]
            options?: Parameters<typeof client.api_key.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiKeysQueryKey(options?: Parameters<typeof client.api_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api_keys', '/api_keys', keyArgs] as const
}

export function getApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.api_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysQueryKey>
  >({
    queryKey: getApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api_keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiKeysMutationKey() {
  return ['api_keys', '/api_keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api_keys.post>[0]
      options?: Parameters<typeof client.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api_keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api_keys.post>[0]
            options?: Parameters<typeof client.api_keys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiKeysIdQueryKey(params: Parameters<typeof client.api_keys>[0]) {
  return ['api_keys', '/api_keys/{id}', params] as const
}

export function getApiKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api_keys>[0],
  options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysIdQueryKey>
  >({
    queryKey: getApiKeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .api_keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api_keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api_keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api_keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiKeysIdMutationKey() {
  return ['api_keys', '/api_keys/{id}', 'DELETE'] as const
}

export function getDeleteApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api_keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api_keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiKeysIdMutationKey() {
  return ['api_keys', '/api_keys/{id}', 'PATCH'] as const
}

export function getPatchApiKeysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api_keys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiKeysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api_keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api_keys>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api_keys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api_keys>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsQueryKey(options?: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsQueryKey>
  >({
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAs2IncomingMessagesQueryKey(
  options?: Parameters<typeof client.as2_incoming_messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['as2_incoming_messages', '/as2_incoming_messages', keyArgs] as const
}

export function getAs2IncomingMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.as2_incoming_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_incoming_messages.get>>['error'], null>,
>(options?: Parameters<typeof client.as2_incoming_messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.as2_incoming_messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAs2IncomingMessagesQueryKey>
  >({
    queryKey: getAs2IncomingMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.as2_incoming_messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAs2IncomingMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.as2_incoming_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_incoming_messages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.as2_incoming_messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAs2IncomingMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.as2_incoming_messages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAs2IncomingMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAs2OutgoingMessagesQueryKey(
  options?: Parameters<typeof client.as2_outgoing_messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['as2_outgoing_messages', '/as2_outgoing_messages', keyArgs] as const
}

export function getAs2OutgoingMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.as2_outgoing_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_outgoing_messages.get>>['error'], null>,
>(options?: Parameters<typeof client.as2_outgoing_messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.as2_outgoing_messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAs2OutgoingMessagesQueryKey>
  >({
    queryKey: getAs2OutgoingMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.as2_outgoing_messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAs2OutgoingMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.as2_outgoing_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_outgoing_messages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.as2_outgoing_messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAs2OutgoingMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.as2_outgoing_messages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAs2OutgoingMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAs2PartnersQueryKey(options?: Parameters<typeof client.as2_partners.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['as2_partners', '/as2_partners', keyArgs] as const
}

export function getAs2PartnersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.as2_partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_partners.get>>['error'], null>,
>(options?: Parameters<typeof client.as2_partners.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.as2_partners.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAs2PartnersQueryKey>
  >({
    queryKey: getAs2PartnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.as2_partners.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAs2Partners<
  TData = Extract<Awaited<ReturnType<typeof client.as2_partners.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_partners.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.as2_partners.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAs2PartnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.as2_partners.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAs2PartnersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAs2PartnersMutationKey() {
  return ['as2_partners', '/as2_partners', 'POST'] as const
}

export function getPostAs2PartnersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.as2_partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.as2_partners.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.as2_partners.post>[0]
      options?: Parameters<typeof client.as2_partners.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAs2PartnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.as2_partners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAs2Partners<
  TError = Exclude<Awaited<ReturnType<typeof client.as2_partners.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.as2_partners.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.as2_partners.post>[0]
            options?: Parameters<typeof client.as2_partners.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAs2PartnersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAs2PartnersIdQueryKey(params: Parameters<typeof client.as2_partners>[0]) {
  return ['as2_partners', '/as2_partners/{id}', params] as const
}

export function getAs2PartnersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.as2_partners>[0],
  options?: Parameters<ReturnType<typeof client.as2_partners>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.as2_partners>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAs2PartnersIdQueryKey>
  >({
    queryKey: getAs2PartnersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .as2_partners(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAs2PartnersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.as2_partners>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.as2_partners>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAs2PartnersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.as2_partners>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAs2PartnersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAs2PartnersIdMutationKey() {
  return ['as2_partners', '/as2_partners/{id}', 'DELETE'] as const
}

export function getDeleteAs2PartnersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.as2_partners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.as2_partners>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.as2_partners>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.as2_partners>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAs2PartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.as2_partners(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAs2PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.as2_partners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.as2_partners>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.as2_partners>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.as2_partners>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAs2PartnersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAs2PartnersIdMutationKey() {
  return ['as2_partners', '/as2_partners/{id}', 'PATCH'] as const
}

export function getPatchAs2PartnersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.as2_partners>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.as2_partners>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.as2_partners>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.as2_partners>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAs2PartnersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.as2_partners(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAs2PartnersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_partners>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.as2_partners>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.as2_partners>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.as2_partners>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.as2_partners>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAs2PartnersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAs2StationsQueryKey(options?: Parameters<typeof client.as2_stations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['as2_stations', '/as2_stations', keyArgs] as const
}

export function getAs2StationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.as2_stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_stations.get>>['error'], null>,
>(options?: Parameters<typeof client.as2_stations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.as2_stations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAs2StationsQueryKey>
  >({
    queryKey: getAs2StationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.as2_stations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAs2Stations<
  TData = Extract<Awaited<ReturnType<typeof client.as2_stations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.as2_stations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.as2_stations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAs2StationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.as2_stations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAs2StationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAs2StationsMutationKey() {
  return ['as2_stations', '/as2_stations', 'POST'] as const
}

export function getPostAs2StationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.as2_stations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.as2_stations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.as2_stations.post>[0]
      options?: Parameters<typeof client.as2_stations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAs2StationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.as2_stations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAs2Stations<
  TError = Exclude<Awaited<ReturnType<typeof client.as2_stations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.as2_stations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.as2_stations.post>[0]
            options?: Parameters<typeof client.as2_stations.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAs2StationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAs2StationsIdQueryKey(params: Parameters<typeof client.as2_stations>[0]) {
  return ['as2_stations', '/as2_stations/{id}', params] as const
}

export function getAs2StationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.as2_stations>[0],
  options?: Parameters<ReturnType<typeof client.as2_stations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.as2_stations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAs2StationsIdQueryKey>
  >({
    queryKey: getAs2StationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .as2_stations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAs2StationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.as2_stations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.as2_stations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAs2StationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.as2_stations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAs2StationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAs2StationsIdMutationKey() {
  return ['as2_stations', '/as2_stations/{id}', 'DELETE'] as const
}

export function getDeleteAs2StationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.as2_stations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.as2_stations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.as2_stations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.as2_stations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAs2StationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.as2_stations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAs2StationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.as2_stations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.as2_stations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.as2_stations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.as2_stations>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAs2StationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAs2StationsIdMutationKey() {
  return ['as2_stations', '/as2_stations/{id}', 'PATCH'] as const
}

export function getPatchAs2StationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.as2_stations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.as2_stations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.as2_stations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.as2_stations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAs2StationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.as2_stations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAs2StationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.as2_stations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.as2_stations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.as2_stations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.as2_stations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.as2_stations>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAs2StationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAutomationRunsQueryKey(
  options: Parameters<typeof client.automation_runs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation_runs', '/automation_runs', keyArgs] as const
}

export function getAutomationRunsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.automation_runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation_runs.get>>['error'], null>,
>(options: Parameters<typeof client.automation_runs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.automation_runs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationRunsQueryKey>
  >({
    queryKey: getAutomationRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automation_runs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationRuns<
  TData = Extract<Awaited<ReturnType<typeof client.automation_runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automation_runs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.automation_runs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.automation_runs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAutomationRunsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAutomationRunsIdQueryKey(params: Parameters<typeof client.automation_runs>[0]) {
  return ['automation_runs', '/automation_runs/{id}', params] as const
}

export function getAutomationRunsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation_runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation_runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automation_runs>[0],
  options?: Parameters<ReturnType<typeof client.automation_runs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automation_runs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationRunsIdQueryKey>
  >({
    queryKey: getAutomationRunsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .automation_runs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationRunsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automation_runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automation_runs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.automation_runs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automation_runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationRunsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automation_runs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAutomationRunsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAutomationsQueryKey(options?: Parameters<typeof client.automations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automations', '/automations', keyArgs] as const
}

export function getAutomationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.get>>['error'], null>,
>(options?: Parameters<typeof client.automations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationsQueryKey>
  >({
    queryKey: getAutomationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.automations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAutomations<
  TData = Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.automations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.automations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.automations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAutomationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAutomationsMutationKey() {
  return ['automations', '/automations', 'POST'] as const
}

export function getPostAutomationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.automations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.automations.post>[0]
      options?: Parameters<typeof client.automations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAutomationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAutomations<
  TError = Exclude<Awaited<ReturnType<typeof client.automations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.automations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.automations.post>[0]
            options?: Parameters<typeof client.automations.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAutomationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAutomationsIdQueryKey(params: Parameters<typeof client.automations>[0]) {
  return ['automations', '/automations/{id}', params] as const
}

export function getAutomationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.automations>[0],
  options?: Parameters<ReturnType<typeof client.automations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAutomationsIdQueryKey>
  >({
    queryKey: getAutomationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .automations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAutomationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.automations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAutomationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.automations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAutomationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAutomationsIdMutationKey() {
  return ['automations', '/automations/{id}', 'DELETE'] as const
}

export function getDeleteAutomationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.automations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.automations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.automations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAutomationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAutomationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.automations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.automations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.automations>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAutomationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAutomationsIdMutationKey() {
  return ['automations', '/automations/{id}', 'PATCH'] as const
}

export function getPatchAutomationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.automations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.automations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.automations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAutomationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.automations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAutomationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.automations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.automations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.automations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.automations>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchAutomationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBandwidthSnapshotsQueryKey(
  options?: Parameters<typeof client.bandwidth_snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bandwidth_snapshots', '/bandwidth_snapshots', keyArgs] as const
}

export function getBandwidthSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bandwidth_snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bandwidth_snapshots.get>>['error'], null>,
>(options?: Parameters<typeof client.bandwidth_snapshots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bandwidth_snapshots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBandwidthSnapshotsQueryKey>
  >({
    queryKey: getBandwidthSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bandwidth_snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBandwidthSnapshots<
  TData = Extract<
    Awaited<ReturnType<typeof client.bandwidth_snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bandwidth_snapshots.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bandwidth_snapshots.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBandwidthSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bandwidth_snapshots.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBandwidthSnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBehaviorsQueryKey(options?: Parameters<typeof client.behaviors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['behaviors', '/behaviors', keyArgs] as const
}

export function getBehaviorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.behaviors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.behaviors.get>>['error'], null>,
>(options?: Parameters<typeof client.behaviors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.behaviors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBehaviorsQueryKey>
  >({
    queryKey: getBehaviorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.behaviors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBehaviors<
  TData = Extract<Awaited<ReturnType<typeof client.behaviors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.behaviors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.behaviors.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBehaviorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.behaviors.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBehaviorsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBehaviorsMutationKey() {
  return ['behaviors', '/behaviors', 'POST'] as const
}

export function getPostBehaviorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.behaviors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.behaviors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.behaviors.post>[0]
      options?: Parameters<typeof client.behaviors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBehaviorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.behaviors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBehaviors<
  TError = Exclude<Awaited<ReturnType<typeof client.behaviors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.behaviors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.behaviors.post>[0]
            options?: Parameters<typeof client.behaviors.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBehaviorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBehaviorsFoldersPathQueryKey(
  params: Parameters<typeof client.behaviors.folders>[0],
  options?: Parameters<ReturnType<typeof client.behaviors.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['behaviors', '/behaviors/folders/{path}', params, keyArgs] as const
}

export function getBehaviorsFoldersPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.behaviors.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.behaviors.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.behaviors.folders>[0],
  options?: Parameters<ReturnType<typeof client.behaviors.folders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.behaviors.folders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBehaviorsFoldersPathQueryKey>
  >({
    queryKey: getBehaviorsFoldersPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.behaviors
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBehaviorsFoldersPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.behaviors.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.behaviors.folders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.behaviors.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.behaviors.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBehaviorsFoldersPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.behaviors.folders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBehaviorsFoldersPathQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBehaviorsWebhookTestMutationKey() {
  return ['behaviors', '/behaviors/webhook/test', 'POST'] as const
}

export function getPostBehaviorsWebhookTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.behaviors.webhook.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.behaviors.webhook.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.behaviors.webhook.test.post>[0]
      options?: Parameters<typeof client.behaviors.webhook.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBehaviorsWebhookTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.behaviors.webhook.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBehaviorsWebhookTest<
  TError = Exclude<Awaited<ReturnType<typeof client.behaviors.webhook.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.behaviors.webhook.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.behaviors.webhook.test.post>[0]
            options?: Parameters<typeof client.behaviors.webhook.test.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBehaviorsWebhookTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBehaviorsIdQueryKey(params: Parameters<typeof client.behaviors>[0]) {
  return ['behaviors', '/behaviors/{id}', params] as const
}

export function getBehaviorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.behaviors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.behaviors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.behaviors>[0],
  options?: Parameters<ReturnType<typeof client.behaviors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.behaviors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBehaviorsIdQueryKey>
  >({
    queryKey: getBehaviorsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .behaviors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBehaviorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.behaviors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.behaviors>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.behaviors>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.behaviors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBehaviorsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.behaviors>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBehaviorsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteBehaviorsIdMutationKey() {
  return ['behaviors', '/behaviors/{id}', 'DELETE'] as const
}

export function getDeleteBehaviorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.behaviors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.behaviors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.behaviors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.behaviors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.behaviors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBehaviorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.behaviors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBehaviorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.behaviors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.behaviors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.behaviors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.behaviors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.behaviors>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBehaviorsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBehaviorsIdMutationKey() {
  return ['behaviors', '/behaviors/{id}', 'PATCH'] as const
}

export function getPatchBehaviorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.behaviors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.behaviors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.behaviors>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.behaviors>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.behaviors>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBehaviorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.behaviors(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBehaviorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.behaviors>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.behaviors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.behaviors>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.behaviors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.behaviors>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBehaviorsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBundleDownloadsQueryKey(
  options?: Parameters<typeof client.bundle_downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bundle_downloads', '/bundle_downloads', keyArgs] as const
}

export function getBundleDownloadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bundle_downloads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_downloads.get>>['error'], null>,
>(options?: Parameters<typeof client.bundle_downloads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bundle_downloads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBundleDownloadsQueryKey>
  >({
    queryKey: getBundleDownloadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bundle_downloads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBundleDownloads<
  TData = Extract<Awaited<ReturnType<typeof client.bundle_downloads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_downloads.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.bundle_downloads.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBundleDownloadsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bundle_downloads.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBundleDownloadsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBundleNotificationsQueryKey(
  options?: Parameters<typeof client.bundle_notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bundle_notifications', '/bundle_notifications', keyArgs] as const
}

export function getBundleNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bundle_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.bundle_notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bundle_notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBundleNotificationsQueryKey>
  >({
    queryKey: getBundleNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bundle_notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBundleNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.bundle_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bundle_notifications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBundleNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bundle_notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBundleNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBundleNotificationsMutationKey() {
  return ['bundle_notifications', '/bundle_notifications', 'POST'] as const
}

export function getPostBundleNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bundle_notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bundle_notifications.post>[0]
      options?: Parameters<typeof client.bundle_notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBundleNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundle_notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBundleNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bundle_notifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bundle_notifications.post>[0]
            options?: Parameters<typeof client.bundle_notifications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBundleNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBundleNotificationsIdQueryKey(
  params: Parameters<typeof client.bundle_notifications>[0],
) {
  return ['bundle_notifications', '/bundle_notifications/{id}', params] as const
}

export function getBundleNotificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bundle_notifications>[0],
  options?: Parameters<ReturnType<typeof client.bundle_notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBundleNotificationsIdQueryKey>
  >({
    queryKey: getBundleNotificationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bundle_notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBundleNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.bundle_notifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBundleNotificationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bundle_notifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBundleNotificationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBundleNotificationsIdMutationKey() {
  return ['bundle_notifications', '/bundle_notifications/{id}', 'DELETE'] as const
}

export function getDeleteBundleNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bundle_notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bundle_notifications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bundle_notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBundleNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundle_notifications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBundleNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bundle_notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bundle_notifications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bundle_notifications>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBundleNotificationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBundleNotificationsIdMutationKey() {
  return ['bundle_notifications', '/bundle_notifications/{id}', 'PATCH'] as const
}

export function getPatchBundleNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bundle_notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bundle_notifications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.bundle_notifications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBundleNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundle_notifications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBundleNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bundle_notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bundle_notifications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bundle_notifications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.bundle_notifications>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBundleNotificationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBundleRecipientsQueryKey(
  options: Parameters<typeof client.bundle_recipients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bundle_recipients', '/bundle_recipients', keyArgs] as const
}

export function getBundleRecipientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bundle_recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_recipients.get>>['error'], null>,
>(options: Parameters<typeof client.bundle_recipients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bundle_recipients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBundleRecipientsQueryKey>
  >({
    queryKey: getBundleRecipientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bundle_recipients.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBundleRecipients<
  TData = Extract<
    Awaited<ReturnType<typeof client.bundle_recipients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_recipients.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bundle_recipients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBundleRecipientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bundle_recipients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBundleRecipientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBundleRecipientsMutationKey() {
  return ['bundle_recipients', '/bundle_recipients', 'POST'] as const
}

export function getPostBundleRecipientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bundle_recipients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bundle_recipients.post>[0]
      options?: Parameters<typeof client.bundle_recipients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBundleRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundle_recipients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBundleRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bundle_recipients.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bundle_recipients.post>[0]
            options?: Parameters<typeof client.bundle_recipients.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBundleRecipientsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBundleRegistrationsQueryKey(
  options?: Parameters<typeof client.bundle_registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bundle_registrations', '/bundle_registrations', keyArgs] as const
}

export function getBundleRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bundle_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_registrations.get>>['error'], null>,
>(options?: Parameters<typeof client.bundle_registrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bundle_registrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBundleRegistrationsQueryKey>
  >({
    queryKey: getBundleRegistrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bundle_registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBundleRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.bundle_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundle_registrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.bundle_registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBundleRegistrationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bundle_registrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBundleRegistrationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBundlesQueryKey(options?: Parameters<typeof client.bundles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bundles', '/bundles', keyArgs] as const
}

export function getBundlesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bundles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundles.get>>['error'], null>,
>(options?: Parameters<typeof client.bundles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bundles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBundlesQueryKey>
  >({
    queryKey: getBundlesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBundles<
  TData = Extract<Awaited<ReturnType<typeof client.bundles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bundles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.bundles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBundlesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bundles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBundlesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBundlesMutationKey() {
  return ['bundles', '/bundles', 'POST'] as const
}

export function getPostBundlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bundles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bundles.post>[0]
      options?: Parameters<typeof client.bundles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBundles<
  TError = Exclude<Awaited<ReturnType<typeof client.bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bundles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bundles.post>[0]
            options?: Parameters<typeof client.bundles.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBundlesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBundlesIdQueryKey(params: Parameters<typeof client.bundles>[0]) {
  return ['bundles', '/bundles/{id}', params] as const
}

export function getBundlesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bundles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bundles>[0],
  options?: Parameters<ReturnType<typeof client.bundles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bundles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBundlesIdQueryKey>
  >({
    queryKey: getBundlesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bundles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBundlesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bundles>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.bundles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bundles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBundlesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bundles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBundlesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteBundlesIdMutationKey() {
  return ['bundles', '/bundles/{id}', 'DELETE'] as const
}

export function getDeleteBundlesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bundles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bundles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bundles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bundles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bundles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBundlesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBundlesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bundles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bundles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bundles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bundles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bundles>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBundlesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBundlesIdMutationKey() {
  return ['bundles', '/bundles/{id}', 'PATCH'] as const
}

export function getPatchBundlesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bundles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bundles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bundles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bundles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.bundles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBundlesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBundlesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bundles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bundles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bundles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bundles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.bundles>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBundlesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBundlesIdShareMutationKey() {
  return ['bundles', '/bundles/{id}/share', 'POST'] as const
}

export function getPostBundlesIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundles>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bundles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bundles>['share']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bundles>['share']['post']>[0]
      options?: Parameters<ReturnType<typeof client.bundles>['share']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBundlesIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bundles(params).share.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBundlesIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bundles>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bundles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bundles>['share']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bundles>['share']['post']>[0]
            options?: Parameters<ReturnType<typeof client.bundles>['share']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBundlesIdShareMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClickwrapsQueryKey(options?: Parameters<typeof client.clickwraps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clickwraps', '/clickwraps', keyArgs] as const
}

export function getClickwrapsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clickwraps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickwraps.get>>['error'], null>,
>(options?: Parameters<typeof client.clickwraps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clickwraps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClickwrapsQueryKey>
  >({
    queryKey: getClickwrapsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clickwraps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createClickwraps<
  TData = Extract<Awaited<ReturnType<typeof client.clickwraps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clickwraps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.clickwraps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getClickwrapsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clickwraps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClickwrapsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostClickwrapsMutationKey() {
  return ['clickwraps', '/clickwraps', 'POST'] as const
}

export function getPostClickwrapsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clickwraps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clickwraps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clickwraps.post>[0]
      options?: Parameters<typeof client.clickwraps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClickwrapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clickwraps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClickwraps<
  TError = Exclude<Awaited<ReturnType<typeof client.clickwraps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.clickwraps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.clickwraps.post>[0]
            options?: Parameters<typeof client.clickwraps.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClickwrapsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClickwrapsIdQueryKey(params: Parameters<typeof client.clickwraps>[0]) {
  return ['clickwraps', '/clickwraps/{id}', params] as const
}

export function getClickwrapsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clickwraps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clickwraps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.clickwraps>[0],
  options?: Parameters<ReturnType<typeof client.clickwraps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clickwraps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClickwrapsIdQueryKey>
  >({
    queryKey: getClickwrapsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clickwraps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClickwrapsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clickwraps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clickwraps>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.clickwraps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clickwraps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClickwrapsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clickwraps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClickwrapsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteClickwrapsIdMutationKey() {
  return ['clickwraps', '/clickwraps/{id}', 'DELETE'] as const
}

export function getDeleteClickwrapsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clickwraps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clickwraps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clickwraps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clickwraps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.clickwraps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClickwrapsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clickwraps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteClickwrapsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clickwraps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clickwraps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clickwraps>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.clickwraps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.clickwraps>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteClickwrapsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchClickwrapsIdMutationKey() {
  return ['clickwraps', '/clickwraps/{id}', 'PATCH'] as const
}

export function getPatchClickwrapsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clickwraps>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clickwraps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clickwraps>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.clickwraps>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.clickwraps>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchClickwrapsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clickwraps(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchClickwrapsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clickwraps>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clickwraps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clickwraps>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.clickwraps>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.clickwraps>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchClickwrapsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDnsRecordsQueryKey(options?: Parameters<typeof client.dns_records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dns_records', '/dns_records', keyArgs] as const
}

export function getDnsRecordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dns_records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns_records.get>>['error'], null>,
>(options?: Parameters<typeof client.dns_records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dns_records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDnsRecordsQueryKey>
  >({
    queryKey: getDnsRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dns_records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDnsRecords<
  TData = Extract<Awaited<ReturnType<typeof client.dns_records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dns_records.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.dns_records.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDnsRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dns_records.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDnsRecordsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getExternalEventsQueryKey(
  options?: Parameters<typeof client.external_events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['external_events', '/external_events', keyArgs] as const
}

export function getExternalEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.external_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.external_events.get>>['error'], null>,
>(options?: Parameters<typeof client.external_events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.external_events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExternalEventsQueryKey>
  >({
    queryKey: getExternalEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.external_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createExternalEvents<
  TData = Extract<Awaited<ReturnType<typeof client.external_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.external_events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.external_events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getExternalEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.external_events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExternalEventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostExternalEventsMutationKey() {
  return ['external_events', '/external_events', 'POST'] as const
}

export function getPostExternalEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.external_events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.external_events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.external_events.post>[0]
      options?: Parameters<typeof client.external_events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExternalEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.external_events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExternalEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.external_events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.external_events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.external_events.post>[0]
            options?: Parameters<typeof client.external_events.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExternalEventsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getExternalEventsIdQueryKey(params: Parameters<typeof client.external_events>[0]) {
  return ['external_events', '/external_events/{id}', params] as const
}

export function getExternalEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.external_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.external_events>[0],
  options?: Parameters<ReturnType<typeof client.external_events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.external_events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExternalEventsIdQueryKey>
  >({
    queryKey: getExternalEventsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .external_events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createExternalEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.external_events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.external_events>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.external_events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.external_events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getExternalEventsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.external_events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExternalEventsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostFileActionsBeginUploadPathMutationKey() {
  return ['file_actions', '/file_actions/begin_upload/{path}', 'POST'] as const
}

export function getPostFileActionsBeginUploadPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.begin_upload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_actions.begin_upload>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_actions.begin_upload>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.file_actions.begin_upload>['post']>[0]
      options?: Parameters<ReturnType<typeof client.file_actions.begin_upload>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileActionsBeginUploadPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_actions.begin_upload(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileActionsBeginUploadPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.begin_upload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_actions.begin_upload>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_actions.begin_upload>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.file_actions.begin_upload>['post']>[0]
            options?: Parameters<ReturnType<typeof client.file_actions.begin_upload>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileActionsBeginUploadPathMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileActionsCopyPathMutationKey() {
  return ['file_actions', '/file_actions/copy/{path}', 'POST'] as const
}

export function getPostFileActionsCopyPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.copy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_actions.copy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_actions.copy>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.file_actions.copy>['post']>[0]
      options?: Parameters<ReturnType<typeof client.file_actions.copy>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileActionsCopyPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_actions.copy(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileActionsCopyPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.copy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_actions.copy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_actions.copy>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.file_actions.copy>['post']>[0]
            options?: Parameters<ReturnType<typeof client.file_actions.copy>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileActionsCopyPathMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFileActionsMetadataPathQueryKey(
  params: Parameters<typeof client.file_actions.metadata>[0],
  options?: Parameters<ReturnType<typeof client.file_actions.metadata>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_actions', '/file_actions/metadata/{path}', params, keyArgs] as const
}

export function getFileActionsMetadataPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_actions.metadata>[0],
  options?: Parameters<ReturnType<typeof client.file_actions.metadata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_actions.metadata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileActionsMetadataPathQueryKey>
  >({
    queryKey: getFileActionsMetadataPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.file_actions
        .metadata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFileActionsMetadataPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.metadata>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.file_actions.metadata>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_actions.metadata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileActionsMetadataPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_actions.metadata>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFileActionsMetadataPathQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostFileActionsMovePathMutationKey() {
  return ['file_actions', '/file_actions/move/{path}', 'POST'] as const
}

export function getPostFileActionsMovePathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.move>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_actions.move>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_actions.move>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.file_actions.move>['post']>[0]
      options?: Parameters<ReturnType<typeof client.file_actions.move>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileActionsMovePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_actions.move(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileActionsMovePath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_actions.move>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_actions.move>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_actions.move>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.file_actions.move>['post']>[0]
            options?: Parameters<ReturnType<typeof client.file_actions.move>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileActionsMovePathMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileCommentReactionsMutationKey() {
  return ['file_comment_reactions', '/file_comment_reactions', 'POST'] as const
}

export function getPostFileCommentReactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.file_comment_reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.file_comment_reactions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.file_comment_reactions.post>[0]
      options?: Parameters<typeof client.file_comment_reactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileCommentReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_comment_reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileCommentReactions<
  TError = Exclude<Awaited<ReturnType<typeof client.file_comment_reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.file_comment_reactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.file_comment_reactions.post>[0]
            options?: Parameters<typeof client.file_comment_reactions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileCommentReactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFileCommentReactionsIdMutationKey() {
  return ['file_comment_reactions', '/file_comment_reactions/{id}', 'DELETE'] as const
}

export function getDeleteFileCommentReactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comment_reactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_comment_reactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_comment_reactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.file_comment_reactions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.file_comment_reactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileCommentReactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_comment_reactions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFileCommentReactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comment_reactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_comment_reactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_comment_reactions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.file_comment_reactions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.file_comment_reactions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFileCommentReactionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFileCommentsMutationKey() {
  return ['file_comments', '/file_comments', 'POST'] as const
}

export function getPostFileCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.file_comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.file_comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.file_comments.post>[0]
      options?: Parameters<typeof client.file_comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFileComments<
  TError = Exclude<Awaited<ReturnType<typeof client.file_comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.file_comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.file_comments.post>[0]
            options?: Parameters<typeof client.file_comments.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileCommentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFileCommentsFilesPathQueryKey(
  params: Parameters<typeof client.file_comments.files>[0],
  options?: Parameters<ReturnType<typeof client.file_comments.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['file_comments', '/file_comments/files/{path}', params, keyArgs] as const
}

export function getFileCommentsFilesPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_comments.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comments.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_comments.files>[0],
  options?: Parameters<ReturnType<typeof client.file_comments.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_comments.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileCommentsFilesPathQueryKey>
  >({
    queryKey: getFileCommentsFilesPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.file_comments
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFileCommentsFilesPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_comments.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comments.files>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.file_comments.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_comments.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileCommentsFilesPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_comments.files>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFileCommentsFilesPathQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteFileCommentsIdMutationKey() {
  return ['file_comments', '/file_comments/{id}', 'DELETE'] as const
}

export function getDeleteFileCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.file_comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.file_comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFileCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFileCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_comments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.file_comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.file_comments>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFileCommentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchFileCommentsIdMutationKey() {
  return ['file_comments', '/file_comments/{id}', 'PATCH'] as const
}

export function getPatchFileCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.file_comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.file_comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.file_comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFileCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file_comments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFileCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.file_comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_comments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.file_comments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.file_comments>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFileCommentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFileMigrationsIdQueryKey(params: Parameters<typeof client.file_migrations>[0]) {
  return ['file_migrations', '/file_migrations/{id}', params] as const
}

export function getFileMigrationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_migrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_migrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file_migrations>[0],
  options?: Parameters<ReturnType<typeof client.file_migrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.file_migrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFileMigrationsIdQueryKey>
  >({
    queryKey: getFileMigrationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .file_migrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFileMigrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.file_migrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file_migrations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.file_migrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.file_migrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFileMigrationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.file_migrations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFileMigrationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFilesPathQueryKey(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/{path}', params, keyArgs] as const
}

export function getFilesPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.files>[0],
  options?: Parameters<ReturnType<typeof client.files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesPathQueryKey>
  >({
    queryKey: getFilesPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFilesPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFilesPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.files>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFilesPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostFilesPathMutationKey() {
  return ['files', '/files/{path}', 'POST'] as const
}

export function getPostFilesPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['post']>[0]
      options?: Parameters<ReturnType<typeof client.files>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFilesPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['post']>[0]
            options?: Parameters<ReturnType<typeof client.files>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFilesPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFilesPathMutationKey() {
  return ['files', '/files/{path}', 'DELETE'] as const
}

export function getDeleteFilesPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFilesPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.files>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFilesPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchFilesPathMutationKey() {
  return ['files', '/files/{path}', 'PATCH'] as const
}

export function getPatchFilesPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.files>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFilesPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFilesPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.files>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.files>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.files>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.files>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFilesPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFoldersPathQueryKey(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['folders', '/folders/{path}', params, keyArgs] as const
}

export function getFoldersPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.folders>[0],
  options?: Parameters<ReturnType<typeof client.folders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersPathQueryKey>
  >({
    queryKey: getFoldersPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFoldersPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFoldersPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.folders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoldersPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostFoldersPathMutationKey() {
  return ['folders', '/folders/{path}', 'POST'] as const
}

export function getPostFoldersPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.folders>['post']>[0]
      options?: Parameters<ReturnType<typeof client.folders>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.folders(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFoldersPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.folders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.folders>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.folders>['post']>[0]
            options?: Parameters<ReturnType<typeof client.folders>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFoldersPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFormFieldSetsQueryKey(
  options?: Parameters<typeof client.form_field_sets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['form_field_sets', '/form_field_sets', keyArgs] as const
}

export function getFormFieldSetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.form_field_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.form_field_sets.get>>['error'], null>,
>(options?: Parameters<typeof client.form_field_sets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.form_field_sets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormFieldSetsQueryKey>
  >({
    queryKey: getFormFieldSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.form_field_sets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFormFieldSets<
  TData = Extract<Awaited<ReturnType<typeof client.form_field_sets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.form_field_sets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.form_field_sets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFormFieldSetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.form_field_sets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormFieldSetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFormFieldSetsMutationKey() {
  return ['form_field_sets', '/form_field_sets', 'POST'] as const
}

export function getPostFormFieldSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.form_field_sets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.form_field_sets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.form_field_sets.post>[0]
      options?: Parameters<typeof client.form_field_sets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormFieldSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.form_field_sets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFormFieldSets<
  TError = Exclude<Awaited<ReturnType<typeof client.form_field_sets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.form_field_sets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.form_field_sets.post>[0]
            options?: Parameters<typeof client.form_field_sets.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFormFieldSetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFormFieldSetsIdQueryKey(params: Parameters<typeof client.form_field_sets>[0]) {
  return ['form_field_sets', '/form_field_sets/{id}', params] as const
}

export function getFormFieldSetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.form_field_sets>[0],
  options?: Parameters<ReturnType<typeof client.form_field_sets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormFieldSetsIdQueryKey>
  >({
    queryKey: getFormFieldSetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .form_field_sets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createFormFieldSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.form_field_sets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormFieldSetsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.form_field_sets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormFieldSetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteFormFieldSetsIdMutationKey() {
  return ['form_field_sets', '/form_field_sets/{id}', 'DELETE'] as const
}

export function getDeleteFormFieldSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.form_field_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.form_field_sets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.form_field_sets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFormFieldSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.form_field_sets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFormFieldSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.form_field_sets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.form_field_sets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.form_field_sets>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteFormFieldSetsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchFormFieldSetsIdMutationKey() {
  return ['form_field_sets', '/form_field_sets/{id}', 'PATCH'] as const
}

export function getPatchFormFieldSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.form_field_sets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.form_field_sets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.form_field_sets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFormFieldSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.form_field_sets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchFormFieldSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.form_field_sets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.form_field_sets>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.form_field_sets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.form_field_sets>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchFormFieldSetsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupUsersQueryKey(options?: Parameters<typeof client.group_users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['group_users', '/group_users', keyArgs] as const
}

export function getGroupUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.group_users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.group_users.get>>['error'], null>,
>(options?: Parameters<typeof client.group_users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.group_users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupUsersQueryKey>
  >({
    queryKey: getGroupUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.group_users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroupUsers<
  TData = Extract<Awaited<ReturnType<typeof client.group_users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.group_users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.group_users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.group_users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGroupUsersMutationKey() {
  return ['group_users', '/group_users', 'POST'] as const
}

export function getPostGroupUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.group_users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.group_users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.group_users.post>[0]
      options?: Parameters<typeof client.group_users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.group_users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.group_users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.group_users.post>[0]
            options?: Parameters<typeof client.group_users.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupUsersIdMutationKey() {
  return ['group_users', '/group_users/{id}', 'DELETE'] as const
}

export function getDeleteGroupUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group_users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group_users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.group_users>['delete']>[0]
      options: Parameters<ReturnType<typeof client.group_users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group_users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.group_users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group_users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.group_users>['delete']>[0]
            options: Parameters<ReturnType<typeof client.group_users>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchGroupUsersIdMutationKey() {
  return ['group_users', '/group_users/{id}', 'PATCH'] as const
}

export function getPatchGroupUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.group_users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.group_users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.group_users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.group_users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.group_users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGroupUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.group_users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.group_users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.group_users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.group_users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.group_users>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsQueryKey(options?: Parameters<typeof client.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups', keyArgs] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostGroupsMutationKey() {
  return ['groups', '/groups', 'POST'] as const
}

export function getPostGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.post>[0]
      options?: Parameters<typeof client.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.groups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.groups.post>[0]
            options?: Parameters<typeof client.groups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteGroupsGroupIdMembershipsUserIdMutationKey() {
  return ['groups', '/groups/{group_id}/memberships/{user_id}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMembershipsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMembershipsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).memberships(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsGroupIdMembershipsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.groups>['memberships']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['memberships']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsGroupIdMembershipsUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchGroupsGroupIdMembershipsUserIdMutationKey() {
  return ['groups', '/groups/{group_id}/memberships/{user_id}', 'PATCH'] as const
}

export function getPatchGroupsGroupIdMembershipsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  params2: Parameters<ReturnType<typeof client.groups>['memberships']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsGroupIdMembershipsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).memberships(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGroupsGroupIdMembershipsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  params2: () => Parameters<ReturnType<typeof client.groups>['memberships']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.groups>['memberships']>['patch']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsGroupIdMembershipsUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsGroupIdPermissionsQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/permissions', params, keyArgs] as const
}

export function getGroupsGroupIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdPermissionsQueryKey>
  >({
    queryKey: getGroupsGroupIdPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGroupsGroupIdUsersQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group_id}/users', params, keyArgs] as const
}

export function getGroupsGroupIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdUsersQueryKey>
  >({
    queryKey: getGroupsGroupIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsGroupIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGroupsGroupIdUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostGroupsGroupIdUsersMutationKey() {
  return ['groups', '/groups/{group_id}/users', 'POST'] as const
}

export function getPostGroupsGroupIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGroupsGroupIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['users']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGroupsGroupIdUsersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGroupsIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{id}', params] as const
}

export function getGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsIdQueryKey>
  >({
    queryKey: getGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'DELETE'] as const
}

export function getDeleteGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchGroupsIdMutationKey() {
  return ['groups', '/groups/{id}', 'PATCH'] as const
}

export function getPatchGroupsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGroupsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGroupsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHistoryQueryKey(options?: Parameters<typeof client.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history', keyArgs] as const
}

export function getHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(options?: Parameters<typeof client.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryQueryKey>
  >({
    queryKey: getHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHistory<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHistoryFilesPathQueryKey(
  params: Parameters<typeof client.history.files>[0],
  options?: Parameters<ReturnType<typeof client.history.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/files/{path}', params, keyArgs] as const
}

export function getHistoryFilesPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.files>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.history.files>[0],
  options?: Parameters<ReturnType<typeof client.history.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.history.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryFilesPathQueryKey>
  >({
    queryKey: getHistoryFilesPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryFilesPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.files>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.history.files>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryFilesPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history.files>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHistoryFilesPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getHistoryFoldersPathQueryKey(
  params: Parameters<typeof client.history.folders>[0],
  options?: Parameters<ReturnType<typeof client.history.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/folders/{path}', params, keyArgs] as const
}

export function getHistoryFoldersPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.history.folders>[0],
  options?: Parameters<ReturnType<typeof client.history.folders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.history.folders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryFoldersPathQueryKey>
  >({
    queryKey: getHistoryFoldersPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryFoldersPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.folders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.history.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryFoldersPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history.folders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHistoryFoldersPathQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHistoryLoginQueryKey(options?: Parameters<typeof client.history.login.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/login', keyArgs] as const
}

export function getHistoryLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.history.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.login.get>>['error'], null>,
>(options?: Parameters<typeof client.history.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryLoginQueryKey>
  >({
    queryKey: getHistoryLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryLogin<
  TData = Extract<Awaited<ReturnType<typeof client.history.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.login.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.history.login.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryLoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.history.login.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHistoryLoginQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHistoryUsersUserIdQueryKey(
  params: Parameters<typeof client.history.users>[0],
  options?: Parameters<ReturnType<typeof client.history.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history/users/{user_id}', params, keyArgs] as const
}

export function getHistoryUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.history.users>[0],
  options?: Parameters<ReturnType<typeof client.history.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.history.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryUsersUserIdQueryKey>
  >({
    queryKey: getHistoryUsersUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.history.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHistoryUsersUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHistoryExportResultsQueryKey(
  options: Parameters<typeof client.history_export_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history_export_results', '/history_export_results', keyArgs] as const
}

export function getHistoryExportResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.history_export_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history_export_results.get>>['error'], null>,
>(options: Parameters<typeof client.history_export_results.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history_export_results.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryExportResultsQueryKey>
  >({
    queryKey: getHistoryExportResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history_export_results.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryExportResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.history_export_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history_export_results.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.history_export_results.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryExportResultsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.history_export_results.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHistoryExportResultsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostHistoryExportsMutationKey() {
  return ['history_exports', '/history_exports', 'POST'] as const
}

export function getPostHistoryExportsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.history_exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.history_exports.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.history_exports.post>[0]
      options?: Parameters<typeof client.history_exports.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHistoryExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.history_exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHistoryExports<
  TError = Exclude<Awaited<ReturnType<typeof client.history_exports.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.history_exports.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.history_exports.post>[0]
            options?: Parameters<typeof client.history_exports.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHistoryExportsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHistoryExportsIdQueryKey(params: Parameters<typeof client.history_exports>[0]) {
  return ['history_exports', '/history_exports/{id}', params] as const
}

export function getHistoryExportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history_exports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.history_exports>[0],
  options?: Parameters<ReturnType<typeof client.history_exports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.history_exports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryExportsIdQueryKey>
  >({
    queryKey: getHistoryExportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .history_exports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHistoryExportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.history_exports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.history_exports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.history_exports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.history_exports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHistoryExportsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.history_exports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHistoryExportsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getInboxRecipientsQueryKey(
  options: Parameters<typeof client.inbox_recipients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbox_recipients', '/inbox_recipients', keyArgs] as const
}

export function getInboxRecipientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inbox_recipients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_recipients.get>>['error'], null>,
>(options: Parameters<typeof client.inbox_recipients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inbox_recipients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxRecipientsQueryKey>
  >({
    queryKey: getInboxRecipientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbox_recipients.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInboxRecipients<
  TData = Extract<Awaited<ReturnType<typeof client.inbox_recipients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_recipients.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.inbox_recipients.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInboxRecipientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.inbox_recipients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getInboxRecipientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostInboxRecipientsMutationKey() {
  return ['inbox_recipients', '/inbox_recipients', 'POST'] as const
}

export function getPostInboxRecipientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inbox_recipients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inbox_recipients.post>[0]
      options?: Parameters<typeof client.inbox_recipients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboxRecipientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbox_recipients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboxRecipients<
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_recipients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.inbox_recipients.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.inbox_recipients.post>[0]
            options?: Parameters<typeof client.inbox_recipients.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInboxRecipientsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInboxRegistrationsQueryKey(
  options?: Parameters<typeof client.inbox_registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbox_registrations', '/inbox_registrations', keyArgs] as const
}

export function getInboxRegistrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbox_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_registrations.get>>['error'], null>,
>(options?: Parameters<typeof client.inbox_registrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inbox_registrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxRegistrationsQueryKey>
  >({
    queryKey: getInboxRegistrationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbox_registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInboxRegistrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.inbox_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_registrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.inbox_registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInboxRegistrationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox_registrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInboxRegistrationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInboxUploadsQueryKey(options?: Parameters<typeof client.inbox_uploads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inbox_uploads', '/inbox_uploads', keyArgs] as const
}

export function getInboxUploadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inbox_uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_uploads.get>>['error'], null>,
>(options?: Parameters<typeof client.inbox_uploads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inbox_uploads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxUploadsQueryKey>
  >({
    queryKey: getInboxUploadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inbox_uploads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInboxUploads<
  TData = Extract<Awaited<ReturnType<typeof client.inbox_uploads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inbox_uploads.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.inbox_uploads.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInboxUploadsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inbox_uploads.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInboxUploadsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInvoicesQueryKey(options?: Parameters<typeof client.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices', keyArgs] as const
}

export function getInvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesQueryKey>
  >({
    queryKey: getInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invoices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInvoicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInvoicesIdQueryKey(params: Parameters<typeof client.invoices>[0]) {
  return ['invoices', '/invoices/{id}', params] as const
}

export function getInvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesIdQueryKey>
  >({
    queryKey: getInvoicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.invoices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInvoicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInvoicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getIpAddressesQueryKey(options?: Parameters<typeof client.ip_addresses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip_addresses', '/ip_addresses', keyArgs] as const
}

export function getIpAddressesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ip_addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.ip_addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ip_addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpAddressesQueryKey>
  >({
    queryKey: getIpAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ip_addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIpAddresses<
  TData = Extract<Awaited<ReturnType<typeof client.ip_addresses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_addresses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ip_addresses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_addresses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpAddressesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIpAddressesExavaultReservedQueryKey(
  options?: Parameters<(typeof client.ip_addresses)['exavault-reserved']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip_addresses', '/ip_addresses/exavault-reserved', keyArgs] as const
}

export function getIpAddressesExavaultReservedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ip_addresses)['exavault-reserved']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ip_addresses)['exavault-reserved']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.ip_addresses)['exavault-reserved']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ip_addresses)['exavault-reserved']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpAddressesExavaultReservedQueryKey>
  >({
    queryKey: getIpAddressesExavaultReservedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ip_addresses['exavault-reserved'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIpAddressesExavaultReserved<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ip_addresses)['exavault-reserved']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ip_addresses)['exavault-reserved']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ip_addresses)['exavault-reserved']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIpAddressesExavaultReservedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.ip_addresses)['exavault-reserved']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpAddressesExavaultReservedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIpAddressesReservedQueryKey(
  options?: Parameters<typeof client.ip_addresses.reserved.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ip_addresses', '/ip_addresses/reserved', keyArgs] as const
}

export function getIpAddressesReservedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.ip_addresses.reserved.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_addresses.reserved.get>>['error'], null>,
>(options?: Parameters<typeof client.ip_addresses.reserved.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ip_addresses.reserved.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpAddressesReservedQueryKey>
  >({
    queryKey: getIpAddressesReservedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ip_addresses.reserved.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIpAddressesReserved<
  TData = Extract<
    Awaited<ReturnType<typeof client.ip_addresses.reserved.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip_addresses.reserved.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.ip_addresses.reserved.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIpAddressesReservedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip_addresses.reserved.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpAddressesReservedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLocksPathQueryKey(
  params: Parameters<typeof client.locks>[0],
  options?: Parameters<ReturnType<typeof client.locks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['locks', '/locks/{path}', params, keyArgs] as const
}

export function getLocksPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.locks>[0],
  options?: Parameters<ReturnType<typeof client.locks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.locks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocksPathQueryKey>
  >({
    queryKey: getLocksPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .locks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLocksPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.locks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLocksPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocksPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostLocksPathMutationKey() {
  return ['locks', '/locks/{path}', 'POST'] as const
}

export function getPostLocksPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.locks>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.locks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.locks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocksPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLocksPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locks>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locks>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.locks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.locks>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLocksPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteLocksPathMutationKey() {
  return ['locks', '/locks/{path}', 'DELETE'] as const
}

export function getDeleteLocksPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.locks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.locks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLocksPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLocksPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.locks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.locks>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLocksPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessageCommentReactionsQueryKey(
  options: Parameters<typeof client.message_comment_reactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['message_comment_reactions', '/message_comment_reactions', keyArgs] as const
}

export function getMessageCommentReactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.message_comment_reactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_comment_reactions.get>>['error'], null>,
>(options: Parameters<typeof client.message_comment_reactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.message_comment_reactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessageCommentReactionsQueryKey>
  >({
    queryKey: getMessageCommentReactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.message_comment_reactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessageCommentReactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.message_comment_reactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_comment_reactions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.message_comment_reactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessageCommentReactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.message_comment_reactions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMessageCommentReactionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMessageCommentReactionsMutationKey() {
  return ['message_comment_reactions', '/message_comment_reactions', 'POST'] as const
}

export function getPostMessageCommentReactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.message_comment_reactions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.message_comment_reactions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.message_comment_reactions.post>[0]
      options?: Parameters<typeof client.message_comment_reactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageCommentReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message_comment_reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessageCommentReactions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.message_comment_reactions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.message_comment_reactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.message_comment_reactions.post>[0]
            options?: Parameters<typeof client.message_comment_reactions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessageCommentReactionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessageCommentReactionsIdQueryKey(
  params: Parameters<typeof client.message_comment_reactions>[0],
) {
  return ['message_comment_reactions', '/message_comment_reactions/{id}', params] as const
}

export function getMessageCommentReactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.message_comment_reactions>[0],
  options?: Parameters<ReturnType<typeof client.message_comment_reactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessageCommentReactionsIdQueryKey>
  >({
    queryKey: getMessageCommentReactionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .message_comment_reactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessageCommentReactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.message_comment_reactions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessageCommentReactionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.message_comment_reactions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessageCommentReactionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMessageCommentReactionsIdMutationKey() {
  return ['message_comment_reactions', '/message_comment_reactions/{id}', 'DELETE'] as const
}

export function getDeleteMessageCommentReactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.message_comment_reactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.message_comment_reactions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.message_comment_reactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessageCommentReactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message_comment_reactions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMessageCommentReactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.message_comment_reactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.message_comment_reactions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.message_comment_reactions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.message_comment_reactions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMessageCommentReactionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessageCommentsQueryKey(
  options: Parameters<typeof client.message_comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['message_comments', '/message_comments', keyArgs] as const
}

export function getMessageCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.message_comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_comments.get>>['error'], null>,
>(options: Parameters<typeof client.message_comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.message_comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessageCommentsQueryKey>
  >({
    queryKey: getMessageCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.message_comments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessageComments<
  TData = Extract<Awaited<ReturnType<typeof client.message_comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_comments.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.message_comments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMessageCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.message_comments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMessageCommentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMessageCommentsMutationKey() {
  return ['message_comments', '/message_comments', 'POST'] as const
}

export function getPostMessageCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message_comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message_comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message_comments.post>[0]
      options?: Parameters<typeof client.message_comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message_comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessageComments<
  TError = Exclude<Awaited<ReturnType<typeof client.message_comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.message_comments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.message_comments.post>[0]
            options?: Parameters<typeof client.message_comments.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessageCommentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessageCommentsIdQueryKey(
  params: Parameters<typeof client.message_comments>[0],
) {
  return ['message_comments', '/message_comments/{id}', params] as const
}

export function getMessageCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.message_comments>[0],
  options?: Parameters<ReturnType<typeof client.message_comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessageCommentsIdQueryKey>
  >({
    queryKey: getMessageCommentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .message_comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessageCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.message_comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.message_comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessageCommentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.message_comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessageCommentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteMessageCommentsIdMutationKey() {
  return ['message_comments', '/message_comments/{id}', 'DELETE'] as const
}

export function getDeleteMessageCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.message_comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.message_comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.message_comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessageCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message_comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMessageCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.message_comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.message_comments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.message_comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.message_comments>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMessageCommentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMessageCommentsIdMutationKey() {
  return ['message_comments', '/message_comments/{id}', 'PATCH'] as const
}

export function getPatchMessageCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.message_comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_comments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.message_comments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.message_comments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessageCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message_comments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMessageCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_comments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.message_comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.message_comments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.message_comments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.message_comments>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMessageCommentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessageReactionsQueryKey(
  options: Parameters<typeof client.message_reactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['message_reactions', '/message_reactions', keyArgs] as const
}

export function getMessageReactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.message_reactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_reactions.get>>['error'], null>,
>(options: Parameters<typeof client.message_reactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.message_reactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessageReactionsQueryKey>
  >({
    queryKey: getMessageReactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.message_reactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessageReactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.message_reactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.message_reactions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.message_reactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessageReactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.message_reactions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMessageReactionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMessageReactionsMutationKey() {
  return ['message_reactions', '/message_reactions', 'POST'] as const
}

export function getPostMessageReactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message_reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message_reactions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message_reactions.post>[0]
      options?: Parameters<typeof client.message_reactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message_reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessageReactions<
  TError = Exclude<Awaited<ReturnType<typeof client.message_reactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.message_reactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.message_reactions.post>[0]
            options?: Parameters<typeof client.message_reactions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessageReactionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessageReactionsIdQueryKey(
  params: Parameters<typeof client.message_reactions>[0],
) {
  return ['message_reactions', '/message_reactions/{id}', params] as const
}

export function getMessageReactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.message_reactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_reactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.message_reactions>[0],
  options?: Parameters<ReturnType<typeof client.message_reactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_reactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessageReactionsIdQueryKey>
  >({
    queryKey: getMessageReactionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .message_reactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessageReactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.message_reactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_reactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.message_reactions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.message_reactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessageReactionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.message_reactions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMessageReactionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMessageReactionsIdMutationKey() {
  return ['message_reactions', '/message_reactions/{id}', 'DELETE'] as const
}

export function getDeleteMessageReactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_reactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.message_reactions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.message_reactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.message_reactions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.message_reactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessageReactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message_reactions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMessageReactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.message_reactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.message_reactions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.message_reactions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.message_reactions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.message_reactions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMessageReactionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagesQueryKey(options: Parameters<typeof client.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['messages', '/messages', keyArgs] as const
}

export function getMessagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(options: Parameters<typeof client.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesQueryKey>
  >({
    queryKey: getMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.messages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMessages<
  TData = Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.messages.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.messages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.messages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostMessagesMutationKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function getPostMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.post>[0]
            options?: Parameters<typeof client.messages.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMessagesIdQueryKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{id}', params] as const
}

export function getMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesIdQueryKey>
  >({
    queryKey: getMessagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMessagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteMessagesIdMutationKey() {
  return ['messages', '/messages/{id}', 'DELETE'] as const
}

export function getDeleteMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMessagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchMessagesIdMutationKey() {
  return ['messages', '/messages/{id}', 'PATCH'] as const
}

export function getPatchMessagesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMessagesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.messages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.messages>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMessagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsQueryKey>
  >({
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostNotificationsMutationKey() {
  return ['notifications', '/notifications', 'POST'] as const
}

export function getPostNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.post>[0]
      options?: Parameters<typeof client.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.post>[0]
            options?: Parameters<typeof client.notifications.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNotificationsIdQueryKey(params: Parameters<typeof client.notifications>[0]) {
  return ['notifications', '/notifications/{id}', params] as const
}

export function getNotificationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications>[0],
  options?: Parameters<ReturnType<typeof client.notifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsIdQueryKey>
  >({
    queryKey: getNotificationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNotificationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNotificationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNotificationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'DELETE'] as const
}

export function getDeleteNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.notifications>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotificationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchNotificationsIdMutationKey() {
  return ['notifications', '/notifications/{id}', 'PATCH'] as const
}

export function getPatchNotificationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notifications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notifications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.notifications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.notifications>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.notifications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.notifications>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchNotificationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPaymentsQueryKey(options?: Parameters<typeof client.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payments', '/payments', keyArgs] as const
}

export function getPaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsQueryKey>
  >({
    queryKey: getPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPayments<
  TData = Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPaymentsIdQueryKey(params: Parameters<typeof client.payments>[0]) {
  return ['payments', '/payments/{id}', params] as const
}

export function getPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payments>[0],
  options?: Parameters<ReturnType<typeof client.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentsIdQueryKey>
  >({
    queryKey: getPaymentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.payments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPermissionsQueryKey(options?: Parameters<typeof client.permissions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permissions', '/permissions', keyArgs] as const
}

export function getPermissionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionsQueryKey>
  >({
    queryKey: getPermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPermissionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPermissionsMutationKey() {
  return ['permissions', '/permissions', 'POST'] as const
}

export function getPostPermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.permissions.post>[0]
      options?: Parameters<typeof client.permissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.permissions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.permissions.post>[0]
            options?: Parameters<typeof client.permissions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPermissionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePermissionsIdMutationKey() {
  return ['permissions', '/permissions/{id}', 'DELETE'] as const
}

export function getDeletePermissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.permissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.permissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.permissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePermissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.permissions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.permissions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.permissions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.permissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.permissions>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePermissionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPrioritiesQueryKey(options: Parameters<typeof client.priorities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['priorities', '/priorities', keyArgs] as const
}

export function getPrioritiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.priorities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.priorities.get>>['error'], null>,
>(options: Parameters<typeof client.priorities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.priorities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPrioritiesQueryKey>
  >({
    queryKey: getPrioritiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.priorities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPriorities<
  TData = Extract<Awaited<ReturnType<typeof client.priorities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.priorities.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.priorities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPrioritiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.priorities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPrioritiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsIdQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}', params] as const
}

export function getProjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdQueryKey>
  >({
    queryKey: getProjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteProjectsIdMutationKey() {
  return ['projects', '/projects/{id}', 'DELETE'] as const
}

export function getDeleteProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchProjectsIdMutationKey() {
  return ['projects', '/projects/{id}', 'PATCH'] as const
}

export function getPatchProjectsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchProjectsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchProjectsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPublicKeysQueryKey(options?: Parameters<typeof client.public_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public_keys', '/public_keys', keyArgs] as const
}

export function getPublicKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.public_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.public_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.public_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPublicKeysQueryKey>
  >({
    queryKey: getPublicKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPublicKeys<
  TData = Extract<Awaited<ReturnType<typeof client.public_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.public_keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.public_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPublicKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.public_keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPublicKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPublicKeysMutationKey() {
  return ['public_keys', '/public_keys', 'POST'] as const
}

export function getPostPublicKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.public_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.public_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.public_keys.post>[0]
      options?: Parameters<typeof client.public_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublicKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPublicKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.public_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.public_keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.public_keys.post>[0]
            options?: Parameters<typeof client.public_keys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPublicKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPublicKeysIdQueryKey(params: Parameters<typeof client.public_keys>[0]) {
  return ['public_keys', '/public_keys/{id}', params] as const
}

export function getPublicKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public_keys>[0],
  options?: Parameters<ReturnType<typeof client.public_keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.public_keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicKeysIdQueryKey>
  >({
    queryKey: getPublicKeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .public_keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPublicKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.public_keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.public_keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPublicKeysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.public_keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPublicKeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeletePublicKeysIdMutationKey() {
  return ['public_keys', '/public_keys/{id}', 'DELETE'] as const
}

export function getDeletePublicKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.public_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.public_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.public_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.public_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePublicKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public_keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePublicKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.public_keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.public_keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.public_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public_keys>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePublicKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchPublicKeysIdMutationKey() {
  return ['public_keys', '/public_keys/{id}', 'PATCH'] as const
}

export function getPatchPublicKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.public_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.public_keys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.public_keys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.public_keys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPublicKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public_keys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPublicKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public_keys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.public_keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.public_keys>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.public_keys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public_keys>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPublicKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRemoteBandwidthSnapshotsQueryKey(
  options?: Parameters<typeof client.remote_bandwidth_snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['remote_bandwidth_snapshots', '/remote_bandwidth_snapshots', keyArgs] as const
}

export function getRemoteBandwidthSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.remote_bandwidth_snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.remote_bandwidth_snapshots.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.remote_bandwidth_snapshots.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.remote_bandwidth_snapshots.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRemoteBandwidthSnapshotsQueryKey>
  >({
    queryKey: getRemoteBandwidthSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.remote_bandwidth_snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRemoteBandwidthSnapshots<
  TData = Extract<
    Awaited<ReturnType<typeof client.remote_bandwidth_snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.remote_bandwidth_snapshots.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.remote_bandwidth_snapshots.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRemoteBandwidthSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.remote_bandwidth_snapshots.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRemoteBandwidthSnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRemoteServersQueryKey(
  options?: Parameters<typeof client.remote_servers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['remote_servers', '/remote_servers', keyArgs] as const
}

export function getRemoteServersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.remote_servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.remote_servers.get>>['error'], null>,
>(options?: Parameters<typeof client.remote_servers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.remote_servers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemoteServersQueryKey>
  >({
    queryKey: getRemoteServersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.remote_servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRemoteServers<
  TData = Extract<Awaited<ReturnType<typeof client.remote_servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.remote_servers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.remote_servers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRemoteServersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.remote_servers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRemoteServersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRemoteServersMutationKey() {
  return ['remote_servers', '/remote_servers', 'POST'] as const
}

export function getPostRemoteServersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.remote_servers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.remote_servers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.remote_servers.post>[0]
      options?: Parameters<typeof client.remote_servers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemoteServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remote_servers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRemoteServers<
  TError = Exclude<Awaited<ReturnType<typeof client.remote_servers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.remote_servers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.remote_servers.post>[0]
            options?: Parameters<typeof client.remote_servers.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRemoteServersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRemoteServersIdQueryKey(params: Parameters<typeof client.remote_servers>[0]) {
  return ['remote_servers', '/remote_servers/{id}', params] as const
}

export function getRemoteServersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.remote_servers>[0],
  options?: Parameters<ReturnType<typeof client.remote_servers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remote_servers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRemoteServersIdQueryKey>
  >({
    queryKey: getRemoteServersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .remote_servers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRemoteServersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.remote_servers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.remote_servers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRemoteServersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.remote_servers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRemoteServersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteRemoteServersIdMutationKey() {
  return ['remote_servers', '/remote_servers/{id}', 'DELETE'] as const
}

export function getDeleteRemoteServersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.remote_servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remote_servers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.remote_servers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.remote_servers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRemoteServersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remote_servers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRemoteServersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.remote_servers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.remote_servers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.remote_servers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.remote_servers>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRemoteServersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRemoteServersIdMutationKey() {
  return ['remote_servers', '/remote_servers/{id}', 'PATCH'] as const
}

export function getPatchRemoteServersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.remote_servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remote_servers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.remote_servers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.remote_servers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRemoteServersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remote_servers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRemoteServersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.remote_servers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.remote_servers>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.remote_servers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.remote_servers>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchRemoteServersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRemoteServersIdConfigurationFileQueryKey(
  params: Parameters<typeof client.remote_servers>[0],
) {
  return ['remote_servers', '/remote_servers/{id}/configuration_file', params] as const
}

export function getRemoteServersIdConfigurationFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.remote_servers>[0],
  options?: Parameters<ReturnType<typeof client.remote_servers>['configuration_file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRemoteServersIdConfigurationFileQueryKey>
  >({
    queryKey: getRemoteServersIdConfigurationFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .remote_servers(params)
        .configuration_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRemoteServersIdConfigurationFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.remote_servers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRemoteServersIdConfigurationFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.remote_servers>['configuration_file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRemoteServersIdConfigurationFileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRemoteServersIdConfigurationFileMutationKey() {
  return ['remote_servers', '/remote_servers/{id}/configuration_file', 'POST'] as const
}

export function getPostRemoteServersIdConfigurationFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.remote_servers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.remote_servers>['configuration_file']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.remote_servers>['configuration_file']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemoteServersIdConfigurationFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .remote_servers(params)
        .configuration_file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRemoteServersIdConfigurationFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.remote_servers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.remote_servers>['configuration_file']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.remote_servers>['configuration_file']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.remote_servers>['configuration_file']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRemoteServersIdConfigurationFileMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRequestsQueryKey(options?: Parameters<typeof client.requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests', keyArgs] as const
}

export function getRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRequestsQueryKey>
  >({
    queryKey: getRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRequests<
  TData = Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.requests.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRequestsMutationKey() {
  return ['requests', '/requests', 'POST'] as const
}

export function getPostRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.requests.post>[0]
      options?: Parameters<typeof client.requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.requests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.requests.post>[0]
            options?: Parameters<typeof client.requests.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRequestsFoldersPathQueryKey(
  params: Parameters<typeof client.requests.folders>[0],
  options?: Parameters<ReturnType<typeof client.requests.folders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['requests', '/requests/folders/{path}', params, keyArgs] as const
}

export function getRequestsFoldersPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests.folders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.requests.folders>[0],
  options?: Parameters<ReturnType<typeof client.requests.folders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests.folders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRequestsFoldersPathQueryKey>
  >({
    queryKey: getRequestsFoldersPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.requests
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRequestsFoldersPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.requests.folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests.folders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.requests.folders>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests.folders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRequestsFoldersPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.requests.folders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRequestsFoldersPathQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteRequestsIdMutationKey() {
  return ['requests', '/requests/{id}', 'DELETE'] as const
}

export function getDeleteRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.requests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.requests>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRequestsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSessionsMutationKey() {
  return ['sessions', '/sessions', 'POST'] as const
}

export function getPostSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options?: Parameters<typeof client.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sessions.post>[0]
            options?: Parameters<typeof client.sessions.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSessionsMutationKey() {
  return ['sessions', '/sessions', 'DELETE'] as const
}

export function getDeleteSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sessions.delete>[0]
      options?: Parameters<typeof client.sessions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sessions.delete>[0]
            options?: Parameters<typeof client.sessions.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSettingsChangesQueryKey(
  options?: Parameters<typeof client.settings_changes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['settings_changes', '/settings_changes', keyArgs] as const
}

export function getSettingsChangesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings_changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings_changes.get>>['error'], null>,
>(options?: Parameters<typeof client.settings_changes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings_changes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsChangesQueryKey>
  >({
    queryKey: getSettingsChangesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings_changes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettingsChanges<
  TData = Extract<Awaited<ReturnType<typeof client.settings_changes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings_changes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings_changes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsChangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings_changes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsChangesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSftpHostKeysQueryKey(options?: Parameters<typeof client.sftp_host_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sftp_host_keys', '/sftp_host_keys', keyArgs] as const
}

export function getSftpHostKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sftp_host_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sftp_host_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.sftp_host_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sftp_host_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSftpHostKeysQueryKey>
  >({
    queryKey: getSftpHostKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sftp_host_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSftpHostKeys<
  TData = Extract<Awaited<ReturnType<typeof client.sftp_host_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sftp_host_keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sftp_host_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSftpHostKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sftp_host_keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSftpHostKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSftpHostKeysMutationKey() {
  return ['sftp_host_keys', '/sftp_host_keys', 'POST'] as const
}

export function getPostSftpHostKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sftp_host_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sftp_host_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sftp_host_keys.post>[0]
      options?: Parameters<typeof client.sftp_host_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSftpHostKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sftp_host_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSftpHostKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.sftp_host_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sftp_host_keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sftp_host_keys.post>[0]
            options?: Parameters<typeof client.sftp_host_keys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSftpHostKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSftpHostKeysIdQueryKey(params: Parameters<typeof client.sftp_host_keys>[0]) {
  return ['sftp_host_keys', '/sftp_host_keys/{id}', params] as const
}

export function getSftpHostKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sftp_host_keys>[0],
  options?: Parameters<ReturnType<typeof client.sftp_host_keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSftpHostKeysIdQueryKey>
  >({
    queryKey: getSftpHostKeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sftp_host_keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSftpHostKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sftp_host_keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSftpHostKeysIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sftp_host_keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSftpHostKeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSftpHostKeysIdMutationKey() {
  return ['sftp_host_keys', '/sftp_host_keys/{id}', 'DELETE'] as const
}

export function getDeleteSftpHostKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sftp_host_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sftp_host_keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sftp_host_keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSftpHostKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sftp_host_keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSftpHostKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sftp_host_keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sftp_host_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sftp_host_keys>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSftpHostKeysIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchSftpHostKeysIdMutationKey() {
  return ['sftp_host_keys', '/sftp_host_keys/{id}', 'PATCH'] as const
}

export function getPatchSftpHostKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sftp_host_keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sftp_host_keys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sftp_host_keys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSftpHostKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sftp_host_keys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSftpHostKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sftp_host_keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sftp_host_keys>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sftp_host_keys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sftp_host_keys>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSftpHostKeysIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSiteQueryKey() {
  return ['site', '/site'] as const
}

export function getSiteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.site.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.get>>['error'], null>,
>(options?: Parameters<typeof client.site.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.site.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSiteQueryKey>
  >({
    queryKey: getSiteQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.site.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSite<
  TData = Extract<Awaited<ReturnType<typeof client.site.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.site.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSiteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.site.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSiteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchSiteMutationKey() {
  return ['site', '/site', 'PATCH'] as const
}

export function getPatchSiteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.site.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.site.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.site.patch>[0]
      options?: Parameters<typeof client.site.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.site.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSite<
  TError = Exclude<Awaited<ReturnType<typeof client.site.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.site.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.site.patch>[0]
            options?: Parameters<typeof client.site.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSiteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSiteApiKeysQueryKey(options?: Parameters<typeof client.site.api_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['site', '/site/api_keys', keyArgs] as const
}

export function getSiteApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.site.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.api_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.site.api_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.site.api_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSiteApiKeysQueryKey>
  >({
    queryKey: getSiteApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.site.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSiteApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.site.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.api_keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.site.api_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSiteApiKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.site.api_keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSiteApiKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSiteApiKeysMutationKey() {
  return ['site', '/site/api_keys', 'POST'] as const
}

export function getPostSiteApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.site.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.site.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.site.api_keys.post>[0]
      options?: Parameters<typeof client.site.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSiteApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.site.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSiteApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.site.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.site.api_keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.site.api_keys.post>[0]
            options?: Parameters<typeof client.site.api_keys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSiteApiKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSiteDnsRecordsQueryKey(
  options?: Parameters<typeof client.site.dns_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['site', '/site/dns_records', keyArgs] as const
}

export function getSiteDnsRecordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.site.dns_records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.dns_records.get>>['error'], null>,
>(options?: Parameters<typeof client.site.dns_records.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.site.dns_records.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSiteDnsRecordsQueryKey>
  >({
    queryKey: getSiteDnsRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.site.dns_records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSiteDnsRecords<
  TData = Extract<Awaited<ReturnType<typeof client.site.dns_records.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.dns_records.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.site.dns_records.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSiteDnsRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.site.dns_records.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSiteDnsRecordsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSiteIpAddressesQueryKey(
  options?: Parameters<typeof client.site.ip_addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['site', '/site/ip_addresses', keyArgs] as const
}

export function getSiteIpAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.site.ip_addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.ip_addresses.get>>['error'], null>,
>(options?: Parameters<typeof client.site.ip_addresses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.site.ip_addresses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSiteIpAddressesQueryKey>
  >({
    queryKey: getSiteIpAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.site.ip_addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSiteIpAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.site.ip_addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.ip_addresses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.site.ip_addresses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSiteIpAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.site.ip_addresses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSiteIpAddressesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSiteTestWebhookMutationKey() {
  return ['site', '/site/test-webhook', 'POST'] as const
}

export function getPostSiteTestWebhookMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.site)['test-webhook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.site)['test-webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.site)['test-webhook']['post']>[0]
      options?: Parameters<(typeof client.site)['test-webhook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSiteTestWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.site['test-webhook'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSiteTestWebhook<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.site)['test-webhook']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.site)['test-webhook']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.site)['test-webhook']['post']>[0]
            options?: Parameters<(typeof client.site)['test-webhook']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSiteTestWebhookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSiteUsageQueryKey() {
  return ['site', '/site/usage'] as const
}

export function getSiteUsageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.site.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.usage.get>>['error'], null>,
>(options?: Parameters<typeof client.site.usage.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.site.usage.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSiteUsageQueryKey>
  >({
    queryKey: getSiteUsageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.site.usage.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSiteUsage<
  TData = Extract<Awaited<ReturnType<typeof client.site.usage.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.site.usage.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.site.usage.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSiteUsageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.site.usage.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSiteUsageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSsoStrategiesQueryKey(
  options?: Parameters<typeof client.sso_strategies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sso_strategies', '/sso_strategies', keyArgs] as const
}

export function getSsoStrategiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sso_strategies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso_strategies.get>>['error'], null>,
>(options?: Parameters<typeof client.sso_strategies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sso_strategies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSsoStrategiesQueryKey>
  >({
    queryKey: getSsoStrategiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sso_strategies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSsoStrategies<
  TData = Extract<Awaited<ReturnType<typeof client.sso_strategies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sso_strategies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sso_strategies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSsoStrategiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sso_strategies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSsoStrategiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSsoStrategiesIdQueryKey(params: Parameters<typeof client.sso_strategies>[0]) {
  return ['sso_strategies', '/sso_strategies/{id}', params] as const
}

export function getSsoStrategiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sso_strategies>[0],
  options?: Parameters<ReturnType<typeof client.sso_strategies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSsoStrategiesIdQueryKey>
  >({
    queryKey: getSsoStrategiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sso_strategies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSsoStrategiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sso_strategies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSsoStrategiesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sso_strategies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSsoStrategiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSsoStrategiesIdSyncMutationKey() {
  return ['sso_strategies', '/sso_strategies/{id}/sync', 'POST'] as const
}

export function getPostSsoStrategiesIdSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sso_strategies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sso_strategies>['sync']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sso_strategies>['sync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsoStrategiesIdSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso_strategies(params).sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSsoStrategiesIdSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sso_strategies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sso_strategies>['sync']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sso_strategies>['sync']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sso_strategies>['sync']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSsoStrategiesIdSyncMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStylesPathQueryKey(params: Parameters<typeof client.styles>[0]) {
  return ['styles', '/styles/{path}', params] as const
}

export function getStylesPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.styles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.styles>[0],
  options?: Parameters<ReturnType<typeof client.styles>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.styles>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStylesPathQueryKey>
  >({
    queryKey: getStylesPathQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .styles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStylesPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.styles>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.styles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.styles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStylesPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.styles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStylesPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteStylesPathMutationKey() {
  return ['styles', '/styles/{path}', 'DELETE'] as const
}

export function getDeleteStylesPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.styles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.styles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.styles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.styles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.styles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStylesPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.styles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteStylesPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.styles>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.styles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.styles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.styles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.styles>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteStylesPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchStylesPathMutationKey() {
  return ['styles', '/styles/{path}', 'PATCH'] as const
}

export function getPatchStylesPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.styles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.styles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.styles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.styles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.styles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStylesPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.styles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchStylesPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.styles>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.styles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.styles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.styles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.styles>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchStylesPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsageDailySnapshotsQueryKey(
  options?: Parameters<typeof client.usage_daily_snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usage_daily_snapshots', '/usage_daily_snapshots', keyArgs] as const
}

export function getUsageDailySnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.usage_daily_snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage_daily_snapshots.get>>['error'], null>,
>(options?: Parameters<typeof client.usage_daily_snapshots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.usage_daily_snapshots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsageDailySnapshotsQueryKey>
  >({
    queryKey: getUsageDailySnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usage_daily_snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsageDailySnapshots<
  TData = Extract<
    Awaited<ReturnType<typeof client.usage_daily_snapshots.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage_daily_snapshots.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.usage_daily_snapshots.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsageDailySnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage_daily_snapshots.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsageDailySnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUsageSnapshotsQueryKey(
  options?: Parameters<typeof client.usage_snapshots.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usage_snapshots', '/usage_snapshots', keyArgs] as const
}

export function getUsageSnapshotsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.usage_snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage_snapshots.get>>['error'], null>,
>(options?: Parameters<typeof client.usage_snapshots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.usage_snapshots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsageSnapshotsQueryKey>
  >({
    queryKey: getUsageSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usage_snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsageSnapshots<
  TData = Extract<Awaited<ReturnType<typeof client.usage_snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usage_snapshots.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.usage_snapshots.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsageSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usage_snapshots.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsageSnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchUserMutationKey() {
  return ['user', '/user', 'PATCH'] as const
}

export function getPatchUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.patch>[0]
      options?: Parameters<typeof client.user.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.patch>[0]
            options?: Parameters<typeof client.user.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserApiKeysQueryKey(options?: Parameters<typeof client.user.api_keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/api_keys', keyArgs] as const
}

export function getUserApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.api_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.user.api_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.api_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserApiKeysQueryKey>
  >({
    queryKey: getUserApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.api_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserApiKeys<
  TData = Extract<Awaited<ReturnType<typeof client.user.api_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.api_keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.api_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserApiKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.api_keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserApiKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserApiKeysMutationKey() {
  return ['user', '/user/api_keys', 'POST'] as const
}

export function getPostUserApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.api_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.api_keys.post>[0]
      options?: Parameters<typeof client.user.api_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.user.api_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.api_keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.api_keys.post>[0]
            options?: Parameters<typeof client.user.api_keys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserApiKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserGroupsQueryKey(options?: Parameters<typeof client.user.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/groups', keyArgs] as const
}

export function getUserGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.user.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserGroupsQueryKey>
  >({
    queryKey: getUserGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserGroups<
  TData = Extract<Awaited<ReturnType<typeof client.user.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserPublicKeysQueryKey(
  options?: Parameters<typeof client.user.public_keys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/public_keys', keyArgs] as const
}

export function getUserPublicKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.public_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.public_keys.get>>['error'], null>,
>(options?: Parameters<typeof client.user.public_keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.public_keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserPublicKeysQueryKey>
  >({
    queryKey: getUserPublicKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.public_keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserPublicKeys<
  TData = Extract<Awaited<ReturnType<typeof client.user.public_keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.public_keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.public_keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserPublicKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.public_keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserPublicKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserPublicKeysMutationKey() {
  return ['user', '/user/public_keys', 'POST'] as const
}

export function getPostUserPublicKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.public_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.public_keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.public_keys.post>[0]
      options?: Parameters<typeof client.user.public_keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserPublicKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.public_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserPublicKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.user.public_keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.public_keys.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.user.public_keys.post>[0]
            options?: Parameters<typeof client.user.public_keys.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserPublicKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserCipherUsesQueryKey(
  options?: Parameters<typeof client.user_cipher_uses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_cipher_uses', '/user_cipher_uses', keyArgs] as const
}

export function getUserCipherUsesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user_cipher_uses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_cipher_uses.get>>['error'], null>,
>(options?: Parameters<typeof client.user_cipher_uses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_cipher_uses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserCipherUsesQueryKey>
  >({
    queryKey: getUserCipherUsesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_cipher_uses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserCipherUses<
  TData = Extract<Awaited<ReturnType<typeof client.user_cipher_uses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_cipher_uses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user_cipher_uses.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserCipherUsesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_cipher_uses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserCipherUsesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUserRequestsQueryKey(options?: Parameters<typeof client.user_requests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_requests', '/user_requests', keyArgs] as const
}

export function getUserRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_requests.get>>['error'], null>,
>(options?: Parameters<typeof client.user_requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user_requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserRequestsQueryKey>
  >({
    queryKey: getUserRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user_requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserRequests<
  TData = Extract<Awaited<ReturnType<typeof client.user_requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user_requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user_requests.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user_requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserRequestsMutationKey() {
  return ['user_requests', '/user_requests', 'POST'] as const
}

export function getPostUserRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_requests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user_requests.post>[0]
      options?: Parameters<typeof client.user_requests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUserRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.user_requests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user_requests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user_requests.post>[0]
            options?: Parameters<typeof client.user_requests.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserRequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserRequestsIdQueryKey(params: Parameters<typeof client.user_requests>[0]) {
  return ['user_requests', '/user_requests/{id}', params] as const
}

export function getUserRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_requests>[0],
  options?: Parameters<ReturnType<typeof client.user_requests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_requests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserRequestsIdQueryKey>
  >({
    queryKey: getUserRequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user_requests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user_requests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_requests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user_requests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user_requests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserRequestsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user_requests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserRequestsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteUserRequestsIdMutationKey() {
  return ['user_requests', '/user_requests/{id}', 'DELETE'] as const
}

export function getDeleteUserRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user_requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user_requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user_requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user_requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user_requests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user_requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user_requests>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUserRequestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function getUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteUsersIdMutationKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function getDeleteUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUsersIdMutationKey() {
  return ['users', '/users/{id}', 'PATCH'] as const
}

export function getPatchUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersId2faResetMutationKey() {
  return ['users', '/users/{id}/2fa/reset', 'POST'] as const
}

export function getPostUsersId2faResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['2fa']['reset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['2fa']['reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersId2faResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['2fa'].reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersId2faReset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['2fa']['reset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['2fa']['reset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['2fa']['reset']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersId2faResetMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersIdResendWelcomeEmailMutationKey() {
  return ['users', '/users/{id}/resend_welcome_email', 'POST'] as const
}

export function getPostUsersIdResendWelcomeEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['resend_welcome_email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['resend_welcome_email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['resend_welcome_email']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['resend_welcome_email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdResendWelcomeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).resend_welcome_email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersIdResendWelcomeEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['resend_welcome_email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['resend_welcome_email']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['resend_welcome_email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['resend_welcome_email']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdResendWelcomeEmailMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersIdUnlockMutationKey() {
  return ['users', '/users/{id}/unlock', 'POST'] as const
}

export function getPostUsersIdUnlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersIdUnlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['unlock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['unlock']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdUnlockMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdApiKeysQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['api_keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/api_keys', params, keyArgs] as const
}

export function getUsersUserIdApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['api_keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdApiKeysQueryKey>
  >({
    queryKey: getUsersUserIdApiKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .api_keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdApiKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['api_keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdApiKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdApiKeysMutationKey() {
  return ['users', '/users/{user_id}/api_keys', 'POST'] as const
}

export function getPostUsersUserIdApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['api_keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['api_keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).api_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['api_keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['api_keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['api_keys']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdApiKeysMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersUserIdCipherUsesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['cipher_uses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/cipher_uses', params, keyArgs] as const
}

export function getUsersUserIdCipherUsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['cipher_uses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['cipher_uses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['cipher_uses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['cipher_uses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdCipherUsesQueryKey>
  >({
    queryKey: getUsersUserIdCipherUsesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .cipher_uses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdCipherUses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['cipher_uses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['cipher_uses']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['cipher_uses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdCipherUsesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['cipher_uses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdCipherUsesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdGroupsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/groups', params, keyArgs] as const
}

export function getUsersUserIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdGroupsQueryKey>
  >({
    queryKey: getUsersUserIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserIdGroupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUsersUserIdPermissionsQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/permissions', params, keyArgs] as const
}

export function getUsersUserIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPermissionsQueryKey>
  >({
    queryKey: getUsersUserIdPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUsersUserIdPublicKeysQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['public_keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user_id}/public_keys', params, keyArgs] as const
}

export function getUsersUserIdPublicKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['public_keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIdPublicKeysQueryKey>
  >({
    queryKey: getUsersUserIdPublicKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .public_keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUsersUserIdPublicKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserIdPublicKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['public_keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersUserIdPublicKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUsersUserIdPublicKeysMutationKey() {
  return ['users', '/users/{user_id}/public_keys', 'POST'] as const
}

export function getPostUsersUserIdPublicKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['public_keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['public_keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdPublicKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).public_keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersUserIdPublicKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['public_keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.users>['public_keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['public_keys']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersUserIdPublicKeysMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhookTestsMutationKey() {
  return ['webhook_tests', '/webhook_tests', 'POST'] as const
}

export function getPostWebhookTestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhook_tests.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhook_tests.post>[0]
      options?: Parameters<typeof client.webhook_tests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook_tests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhookTests<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook_tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhook_tests.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhook_tests.post>[0]
            options?: Parameters<typeof client.webhook_tests.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookTestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
