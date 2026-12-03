import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAgentStatusKey() {
  return ['agent-status'] as const
}

export function getContactKey() {
  return ['contact'] as const
}

export function getContactFlowModulesKey() {
  return ['contact-flow-modules'] as const
}

export function getContactFlowModulesSummaryKey() {
  return ['contact-flow-modules-summary'] as const
}

export function getContactFlowsKey() {
  return ['contact-flows'] as const
}

export function getContactFlowsSummaryKey() {
  return ['contact-flows-summary'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getDefaultVocabularyKey() {
  return ['default-vocabulary'] as const
}

export function getDefaultVocabularySummaryKey() {
  return ['default-vocabulary-summary'] as const
}

export function getHoursOfOperationsKey() {
  return ['hours-of-operations'] as const
}

export function getHoursOfOperationsSummaryKey() {
  return ['hours-of-operations-summary'] as const
}

export function getInstanceKey() {
  return ['instance'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getPhoneNumberKey() {
  return ['phone-number'] as const
}

export function getPhoneNumbersSummaryKey() {
  return ['phone-numbers-summary'] as const
}

export function getPromptsSummaryKey() {
  return ['prompts-summary'] as const
}

export function getQueuesKey() {
  return ['queues'] as const
}

export function getQueuesSummaryKey() {
  return ['queues-summary'] as const
}

export function getQuickConnectsKey() {
  return ['quick-connects'] as const
}

export function getRoutingProfilesKey() {
  return ['routing-profiles'] as const
}

export function getRoutingProfilesSummaryKey() {
  return ['routing-profiles-summary'] as const
}

export function getRulesKey() {
  return ['rules'] as const
}

export function getSearchQueuesKey() {
  return ['search-queues'] as const
}

export function getSearchRoutingProfilesKey() {
  return ['search-routing-profiles'] as const
}

export function getSearchSecurityProfilesKey() {
  return ['search-security-profiles'] as const
}

export function getSearchUsersKey() {
  return ['search-users'] as const
}

export function getSecurityProfilesKey() {
  return ['security-profiles'] as const
}

export function getSecurityProfilesPermissionsKey() {
  return ['security-profiles-permissions'] as const
}

export function getSecurityProfilesSummaryKey() {
  return ['security-profiles-summary'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTrafficDistributionKey() {
  return ['traffic-distribution'] as const
}

export function getTrafficDistributionGroupKey() {
  return ['traffic-distribution-group'] as const
}

export function getTrafficDistributionGroupsKey() {
  return ['traffic-distribution-groups'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUserHierarchyGroupsKey() {
  return ['user-hierarchy-groups'] as const
}

export function getUserHierarchyGroupsSummaryKey() {
  return ['user-hierarchy-groups-summary'] as const
}

export function getUserHierarchyStructureKey() {
  return ['user-hierarchy-structure'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getUsersSummaryKey() {
  return ['users-summary'] as const
}

export function getVocabularyKey() {
  return ['vocabulary'] as const
}

export function getVocabularyRemoveKey() {
  return ['vocabulary-remove'] as const
}

export function getVocabularySummaryKey() {
  return ['vocabulary-summary'] as const
}

export function getPutInstanceInstanceIdApprovedOriginMutationKey() {
  return ['instance', '/instance/{InstanceId}/approved-origin', 'PUT'] as const
}

export function getPutInstanceInstanceIdApprovedOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdApprovedOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params)['approved-origin'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdApprovedOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdApprovedOriginMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdBotMutationKey() {
  return ['instance', '/instance/{InstanceId}/bot', 'PUT'] as const
}

export function getPutInstanceInstanceIdBotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['bot']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['bot']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdBotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).bot.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdBot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['bot']['put']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['bot']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdBotMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInstanceInstanceIdBotMutationKey() {
  return ['instance', '/instance/{InstanceId}/bot', 'POST'] as const
}

export function getPostInstanceInstanceIdBotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['bot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['bot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstanceInstanceIdBotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).bot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstanceInstanceIdBot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['bot']['post']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['bot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInstanceInstanceIdBotMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDefaultVocabularyInstanceIdLanguageCodeMutationKey() {
  return ['default-vocabulary', '/default-vocabulary/{InstanceId}/{LanguageCode}', 'PUT'] as const
}

export function getPutDefaultVocabularyInstanceIdLanguageCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['default-vocabulary']>[0],
  params2: Parameters<ReturnType<(typeof client)['default-vocabulary']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDefaultVocabularyInstanceIdLanguageCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['default-vocabulary'](params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDefaultVocabularyInstanceIdLanguageCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['default-vocabulary']>[0],
  params2: Parameters<ReturnType<(typeof client)['default-vocabulary']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDefaultVocabularyInstanceIdLanguageCodeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdStorageConfigMutationKey() {
  return ['instance', '/instance/{InstanceId}/storage-config', 'PUT'] as const
}

export function getPutInstanceInstanceIdStorageConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['storage-config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['storage-config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdStorageConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params)['storage-config'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdStorageConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['storage-config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['storage-config']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdStorageConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdLambdaFunctionMutationKey() {
  return ['instance', '/instance/{InstanceId}/lambda-function', 'PUT'] as const
}

export function getPutInstanceInstanceIdLambdaFunctionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-function']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-function']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdLambdaFunctionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params)['lambda-function'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdLambdaFunction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-function']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-function']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdLambdaFunctionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdLexBotMutationKey() {
  return ['instance', '/instance/{InstanceId}/lex-bot', 'PUT'] as const
}

export function getPutInstanceInstanceIdLexBotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bot']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bot']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdLexBotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params)['lex-bot'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdLexBot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bot']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bot']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdLexBotMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutPhoneNumberPhoneNumberIdContactFlowMutationKey() {
  return ['phone-number', '/phone-number/{PhoneNumberId}/contact-flow', 'PUT'] as const
}

export function getPutPhoneNumberPhoneNumberIdContactFlowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-number']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPhoneNumberPhoneNumberIdContactFlowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'](params)['contact-flow'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutPhoneNumberPhoneNumberIdContactFlow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['phone-number']>['contact-flow']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPhoneNumberPhoneNumberIdContactFlowMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesInstanceIdQueueIdAssociateQuickConnectsMutationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/associate-quick-connects', 'POST'] as const
}

export function getPostQueuesInstanceIdQueueIdAssociateQuickConnectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesInstanceIdQueueIdAssociateQuickConnectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queues(params)(params2)
        ['associate-quick-connects'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesInstanceIdQueueIdAssociateQuickConnects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesInstanceIdQueueIdAssociateQuickConnectsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesMutationKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/associate-queues',
    'POST',
  ] as const
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['routing-profiles'](params)(params2)[
        'associate-queues'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdAssociateQueues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['routing-profiles']>
              >['associate-queues']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdSecurityKeyMutationKey() {
  return ['instance', '/instance/{InstanceId}/security-key', 'PUT'] as const
}

export function getPutInstanceInstanceIdSecurityKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['security-key']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdSecurityKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params)['security-key'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdSecurityKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['security-key']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdSecurityKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumberClaimMutationKey() {
  return ['phone-number', '/phone-number/claim', 'POST'] as const
}

export function getPostPhoneNumberClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number']['claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-number']['claim']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['claim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumberClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'].claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumberClaim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number']['claim']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-number']['claim']['post']>[0]
          options?: Parameters<(typeof client)['phone-number']['claim']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumberClaimMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAgentStatusInstanceIdQueryKey(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent-status', '/agent-status/{InstanceId}', params, keyArgs] as const
}

export function getAgentStatusInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentStatusInstanceIdQueryKey>
  >({
    queryKey: getAgentStatusInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['agent-status'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAgentStatusInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentStatusInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentStatusInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentStatusInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentStatusInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentStatusInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAgentStatusInstanceIdMutationKey() {
  return ['agent-status', '/agent-status/{InstanceId}', 'PUT'] as const
}

export function getPutAgentStatusInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['agent-status']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAgentStatusInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['agent-status'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAgentStatusInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAgentStatusInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutContactFlowsInstanceIdMutationKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}', 'PUT'] as const
}

export function getPutContactFlowsInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['contact-flows']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['contact-flows']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactFlowsInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flows'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactFlowsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-flows']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactFlowsInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutContactFlowModulesInstanceIdMutationKey() {
  return ['contact-flow-modules', '/contact-flow-modules/{InstanceId}', 'PUT'] as const
}

export function getPutContactFlowModulesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['contact-flow-modules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactFlowModulesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flow-modules'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactFlowModulesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactFlowModulesInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutHoursOfOperationsInstanceIdMutationKey() {
  return ['hours-of-operations', '/hours-of-operations/{InstanceId}', 'PUT'] as const
}

export function getPutHoursOfOperationsInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['hours-of-operations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutHoursOfOperationsInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['hours-of-operations'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHoursOfOperationsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutHoursOfOperationsInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceQueryKey(options?: Parameters<typeof client.instance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance', keyArgs] as const
}

export function getInstanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: Parameters<typeof client.instance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceQueryKey>
  >({
    queryKey: getInstanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.instance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInstance<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstance<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstanceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutInstanceMutationKey() {
  return ['instance', '/instance', 'PUT'] as const
}

export function getPutInstanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.instance.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.instance.put>[0]
      options?: Parameters<typeof client.instance.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.instance.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.instance.put>[0]
          options?: Parameters<typeof client.instance.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdIntegrationAssociationsQueryKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/integration-associations', params, keyArgs] as const
}

export function getInstanceInstanceIdIntegrationAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdIntegrationAssociationsQueryKey>
  >({
    queryKey: getInstanceInstanceIdIntegrationAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['integration-associations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdIntegrationAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdIntegrationAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdIntegrationAssociationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdIntegrationAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdIntegrationAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdIntegrationAssociationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdIntegrationAssociationsMutationKey() {
  return ['instance', '/instance/{InstanceId}/integration-associations', 'PUT'] as const
}

export function getPutInstanceInstanceIdIntegrationAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['integration-associations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdIntegrationAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['integration-associations'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdIntegrationAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['integration-associations']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.instance>['integration-associations']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdIntegrationAssociationsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactCreateParticipantMutationKey() {
  return ['contact', '/contact/create-participant', 'POST'] as const
}

export function getPostContactCreateParticipantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['create-participant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['create-participant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['create-participant']['post']>[0]
      options?: Parameters<(typeof client.contact)['create-participant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactCreateParticipantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['create-participant'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactCreateParticipant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['create-participant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['create-participant']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['create-participant']['post']>[0]
          options?: Parameters<(typeof client.contact)['create-participant']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactCreateParticipantMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutQueuesInstanceIdMutationKey() {
  return ['queues', '/queues/{InstanceId}', 'PUT'] as const
}

export function getPutQueuesInstanceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.queues>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.queues>['put']>[0]
      options?: Parameters<ReturnType<typeof client.queues>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQueuesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQueuesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.queues>['put']>[0]
          options?: Parameters<ReturnType<typeof client.queues>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQueuesInstanceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuickConnectsInstanceIdQueryKey(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quick-connects', '/quick-connects/{InstanceId}', params, keyArgs] as const
}

export function getQuickConnectsInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuickConnectsInstanceIdQueryKey>
  >({
    queryKey: getQuickConnectsInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['quick-connects'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuickConnectsInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuickConnectsInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuickConnectsInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuickConnectsInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuickConnectsInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuickConnectsInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutQuickConnectsInstanceIdMutationKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}', 'PUT'] as const
}

export function getPutQuickConnectsInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['quick-connects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuickConnectsInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['quick-connects'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQuickConnectsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutQuickConnectsInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRoutingProfilesInstanceIdMutationKey() {
  return ['routing-profiles', '/routing-profiles/{InstanceId}', 'PUT'] as const
}

export function getPutRoutingProfilesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['routing-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRoutingProfilesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['routing-profiles'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRoutingProfilesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRoutingProfilesInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRulesInstanceIdQueryKey(
  params: Parameters<typeof client.rules>[0],
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules/{InstanceId}', params, keyArgs] as const
}

export function getRulesInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesInstanceIdQueryKey>
  >({
    queryKey: getRulesInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRulesInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesInstanceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRulesInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesInstanceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRulesInstanceIdMutationKey() {
  return ['rules', '/rules/{InstanceId}', 'POST'] as const
}

export function getPostRulesInstanceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.rules>['post']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRulesInstanceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSecurityProfilesInstanceIdMutationKey() {
  return ['security-profiles', '/security-profiles/{InstanceId}', 'PUT'] as const
}

export function getPutSecurityProfilesInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['security-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSecurityProfilesInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSecurityProfilesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSecurityProfilesInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdTaskTemplateQueryKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/task/template', params, keyArgs] as const
}

export function getInstanceInstanceIdTaskTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdTaskTemplateQueryKey>
  >({
    queryKey: getInstanceInstanceIdTaskTemplateQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        .task.template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdTaskTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdTaskTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdTaskTemplateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdTaskTemplate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdTaskTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdTaskTemplateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdTaskTemplateMutationKey() {
  return ['instance', '/instance/{InstanceId}/task/template', 'PUT'] as const
}

export function getPutInstanceInstanceIdTaskTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInstanceInstanceIdTaskTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).task.template.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdTaskTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInstanceInstanceIdTaskTemplateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutTrafficDistributionGroupMutationKey() {
  return ['traffic-distribution-group', '/traffic-distribution-group', 'PUT'] as const
}

export function getPutTrafficDistributionGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-group']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-distribution-group']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['traffic-distribution-group']['put']>[0]
      options?: Parameters<(typeof client)['traffic-distribution-group']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTrafficDistributionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['traffic-distribution-group'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTrafficDistributionGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-group']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-distribution-group']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['traffic-distribution-group']['put']>[0]
          options?: Parameters<(typeof client)['traffic-distribution-group']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTrafficDistributionGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.instance>['integration-associations']
          >['use-cases']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey
    >
  >({
    queryKey: getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['integration-associations'](params2)
        ['use-cases'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.instance>['integration-associations']
              >['use-cases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.instance>['integration-associations']
              >['use-cases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesMutationKey() {
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
    'PUT',
  ] as const
}

export function getPutInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.instance>['integration-associations']
          >['use-cases']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['integration-associations'](params2)
        ['use-cases'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.instance>['integration-associations']
        >['use-cases']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.instance>['integration-associations']
              >['use-cases']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.instance>['integration-associations']
            >['use-cases']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.instance>['integration-associations']
            >['use-cases']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersInstanceIdMutationKey() {
  return ['users', '/users/{InstanceId}', 'PUT'] as const
}

export function getPutUsersInstanceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersInstanceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUserHierarchyGroupsInstanceIdMutationKey() {
  return ['user-hierarchy-groups', '/user-hierarchy-groups/{InstanceId}', 'PUT'] as const
}

export function getPutUserHierarchyGroupsInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['user-hierarchy-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserHierarchyGroupsInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['user-hierarchy-groups'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserHierarchyGroupsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserHierarchyGroupsInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVocabularyInstanceIdMutationKey() {
  return ['vocabulary', '/vocabulary/{InstanceId}', 'POST'] as const
}

export function getPostVocabularyInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vocabulary>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vocabulary>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vocabulary>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vocabulary>['post']>[0]
      options?: Parameters<ReturnType<typeof client.vocabulary>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVocabularyInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vocabulary(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVocabularyInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vocabulary>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vocabulary>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vocabulary>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.vocabulary>['post']>[0]
          options?: Parameters<ReturnType<typeof client.vocabulary>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVocabularyInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactFlowsInstanceIdContactFlowIdQueryKey(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
) {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}', params, params2] as const
}

export function getContactFlowsInstanceIdContactFlowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactFlowsInstanceIdContactFlowIdQueryKey>
  >({
    queryKey: getContactFlowsInstanceIdContactFlowIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['contact-flows'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactFlowsInstanceIdContactFlowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowsInstanceIdContactFlowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactFlowsInstanceIdContactFlowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactFlowsInstanceIdContactFlowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowsInstanceIdContactFlowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactFlowsInstanceIdContactFlowIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteContactFlowsInstanceIdContactFlowIdMutationKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}', 'DELETE'] as const
}

export function getDeleteContactFlowsInstanceIdContactFlowIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactFlowsInstanceIdContactFlowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flows'](params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactFlowsInstanceIdContactFlowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactFlowsInstanceIdContactFlowIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
) {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
    params,
    params2,
  ] as const
}

export function getContactFlowModulesInstanceIdContactFlowModuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey>
  >({
    queryKey: getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['contact-flow-modules'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactFlowModulesInstanceIdContactFlowModuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactFlowModulesInstanceIdContactFlowModuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactFlowModulesInstanceIdContactFlowModuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactFlowModulesInstanceIdContactFlowModuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteContactFlowModulesInstanceIdContactFlowModuleIdMutationKey() {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
    'DELETE',
  ] as const
}

export function getDeleteContactFlowModulesInstanceIdContactFlowModuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContactFlowModulesInstanceIdContactFlowModuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flow-modules'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContactFlowModulesInstanceIdContactFlowModuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContactFlowModulesInstanceIdContactFlowModuleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
) {
  return [
    'hours-of-operations',
    '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    params,
    params2,
  ] as const
}

export function getHoursOfOperationsInstanceIdHoursOfOperationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey>
  >({
    queryKey: getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['hours-of-operations'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHoursOfOperationsInstanceIdHoursOfOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHoursOfOperationsInstanceIdHoursOfOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHoursOfOperationsInstanceIdHoursOfOperationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHoursOfOperationsInstanceIdHoursOfOperationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostHoursOfOperationsInstanceIdHoursOfOperationIdMutationKey() {
  return [
    'hours-of-operations',
    '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    'POST',
  ] as const
}

export function getPostHoursOfOperationsInstanceIdHoursOfOperationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHoursOfOperationsInstanceIdHoursOfOperationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['hours-of-operations'](params)(params2).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostHoursOfOperationsInstanceIdHoursOfOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostHoursOfOperationsInstanceIdHoursOfOperationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteHoursOfOperationsInstanceIdHoursOfOperationIdMutationKey() {
  return [
    'hours-of-operations',
    '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    'DELETE',
  ] as const
}

export function getDeleteHoursOfOperationsInstanceIdHoursOfOperationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHoursOfOperationsInstanceIdHoursOfOperationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['hours-of-operations'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHoursOfOperationsInstanceIdHoursOfOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteHoursOfOperationsInstanceIdHoursOfOperationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdQueryKey(params: Parameters<typeof client.instance>[0]) {
  return ['instance', '/instance/{InstanceId}', params] as const
}

export function getInstanceInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdQueryKey>
  >({
    queryKey: getInstanceInstanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInstanceInstanceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInstanceInstanceIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdMutationKey() {
  return ['instance', '/instance/{InstanceId}', 'DELETE'] as const
}

export function getDeleteInstanceInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInstanceInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdMutationKey() {
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}',
    'DELETE',
  ] as const
}

export function getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['integration-associations'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuickConnectsInstanceIdQuickConnectIdQueryKey(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
) {
  return [
    'quick-connects',
    '/quick-connects/{InstanceId}/{QuickConnectId}',
    params,
    params2,
  ] as const
}

export function getQuickConnectsInstanceIdQuickConnectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuickConnectsInstanceIdQuickConnectIdQueryKey>
  >({
    queryKey: getQuickConnectsInstanceIdQuickConnectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['quick-connects'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuickConnectsInstanceIdQuickConnectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuickConnectsInstanceIdQuickConnectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuickConnectsInstanceIdQuickConnectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuickConnectsInstanceIdQuickConnectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuickConnectsInstanceIdQuickConnectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuickConnectsInstanceIdQuickConnectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteQuickConnectsInstanceIdQuickConnectIdMutationKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}/{QuickConnectId}', 'DELETE'] as const
}

export function getDeleteQuickConnectsInstanceIdQuickConnectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuickConnectsInstanceIdQuickConnectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['quick-connects'](params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuickConnectsInstanceIdQuickConnectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteQuickConnectsInstanceIdQuickConnectIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRulesInstanceIdRuleIdQueryKey(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
) {
  return ['rules', '/rules/{InstanceId}/{RuleId}', params, params2] as const
}

export function getRulesInstanceIdRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRulesInstanceIdRuleIdQueryKey>
  >({
    queryKey: getRulesInstanceIdRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rules(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRulesInstanceIdRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesInstanceIdRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRulesInstanceIdRuleIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRulesInstanceIdRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesInstanceIdRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRulesInstanceIdRuleIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRulesInstanceIdRuleIdMutationKey() {
  return ['rules', '/rules/{InstanceId}/{RuleId}', 'PUT'] as const
}

export function getPutRulesInstanceIdRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRulesInstanceIdRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRulesInstanceIdRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRulesInstanceIdRuleIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRulesInstanceIdRuleIdMutationKey() {
  return ['rules', '/rules/{InstanceId}/{RuleId}', 'DELETE'] as const
}

export function getDeleteRulesInstanceIdRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesInstanceIdRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesInstanceIdRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRulesInstanceIdRuleIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecurityProfilesInstanceIdSecurityProfileIdQueryKey(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
) {
  return [
    'security-profiles',
    '/security-profiles/{InstanceId}/{SecurityProfileId}',
    params,
    params2,
  ] as const
}

export function getSecurityProfilesInstanceIdSecurityProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityProfilesInstanceIdSecurityProfileIdQueryKey>
  >({
    queryKey: getSecurityProfilesInstanceIdSecurityProfileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-profiles'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityProfilesInstanceIdSecurityProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesInstanceIdSecurityProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecurityProfilesInstanceIdSecurityProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecurityProfilesInstanceIdSecurityProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesInstanceIdSecurityProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecurityProfilesInstanceIdSecurityProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSecurityProfilesInstanceIdSecurityProfileIdMutationKey() {
  return [
    'security-profiles',
    '/security-profiles/{InstanceId}/{SecurityProfileId}',
    'POST',
  ] as const
}

export function getPostSecurityProfilesInstanceIdSecurityProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityProfilesInstanceIdSecurityProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityProfilesInstanceIdSecurityProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecurityProfilesInstanceIdSecurityProfileIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSecurityProfilesInstanceIdSecurityProfileIdMutationKey() {
  return [
    'security-profiles',
    '/security-profiles/{InstanceId}/{SecurityProfileId}',
    'DELETE',
  ] as const
}

export function getDeleteSecurityProfilesInstanceIdSecurityProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecurityProfilesInstanceIdSecurityProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['security-profiles'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecurityProfilesInstanceIdSecurityProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecurityProfilesInstanceIdSecurityProfileIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instance',
    '/instance/{InstanceId}/task/template/{TaskTemplateId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey>
  >({
    queryKey: getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        .task.template(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdTaskTemplateTaskTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdTaskTemplateTaskTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInstanceInstanceIdTaskTemplateTaskTemplateIdMutationKey() {
  return ['instance', '/instance/{InstanceId}/task/template/{TaskTemplateId}', 'POST'] as const
}

export function getPostInstanceInstanceIdTaskTemplateTaskTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstanceInstanceIdTaskTemplateTaskTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        .task.template(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstanceInstanceIdTaskTemplateTaskTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInstanceInstanceIdTaskTemplateTaskTemplateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdTaskTemplateTaskTemplateIdMutationKey() {
  return ['instance', '/instance/{InstanceId}/task/template/{TaskTemplateId}', 'DELETE'] as const
}

export function getDeleteInstanceInstanceIdTaskTemplateTaskTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceInstanceIdTaskTemplateTaskTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        .task.template(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceIdTaskTemplateTaskTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInstanceInstanceIdTaskTemplateTaskTemplateIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
) {
  return [
    'traffic-distribution-group',
    '/traffic-distribution-group/{TrafficDistributionGroupId}',
    params,
  ] as const
}

export function getTrafficDistributionGroupTrafficDistributionGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
  options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey>
  >({
    queryKey: getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['traffic-distribution-group'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrafficDistributionGroupTrafficDistributionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrafficDistributionGroupTrafficDistributionGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrafficDistributionGroupTrafficDistributionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrafficDistributionGroupTrafficDistributionGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTrafficDistributionGroupTrafficDistributionGroupIdMutationKey() {
  return [
    'traffic-distribution-group',
    '/traffic-distribution-group/{TrafficDistributionGroupId}',
    'DELETE',
  ] as const
}

export function getDeleteTrafficDistributionGroupTrafficDistributionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['traffic-distribution-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTrafficDistributionGroupTrafficDistributionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['traffic-distribution-group'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTrafficDistributionGroupTrafficDistributionGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['traffic-distribution-group']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteTrafficDistributionGroupTrafficDistributionGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdMutationKey() {
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases/{UseCaseId}',
    'DELETE',
  ] as const
}

export function getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['integration-associations'](params2)
        ['use-cases'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.instance>['integration-associations']
                >['use-cases']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.instance>['integration-associations']
              >['use-cases']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.instance>['integration-associations']
              >['use-cases']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersInstanceIdUserIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return ['users', '/users/{InstanceId}/{UserId}', params, params2] as const
}

export function getUsersInstanceIdUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersInstanceIdUserIdQueryKey>
  >({
    queryKey: getUsersInstanceIdUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersInstanceIdUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersInstanceIdUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersInstanceIdUserIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersInstanceIdUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersInstanceIdUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersInstanceIdUserIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUsersInstanceIdUserIdMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}', 'DELETE'] as const
}

export function getDeleteUsersInstanceIdUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersInstanceIdUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersInstanceIdUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersInstanceIdUserIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
) {
  return [
    'user-hierarchy-groups',
    '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
    params,
    params2,
  ] as const
}

export function getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey>
  >({
    queryKey: getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-hierarchy-groups'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserHierarchyGroupsInstanceIdHierarchyGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserHierarchyGroupsInstanceIdHierarchyGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserHierarchyGroupsInstanceIdHierarchyGroupIdMutationKey() {
  return [
    'user-hierarchy-groups',
    '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
    'DELETE',
  ] as const
}

export function getDeleteUserHierarchyGroupsInstanceIdHierarchyGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserHierarchyGroupsInstanceIdHierarchyGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['user-hierarchy-groups'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserHierarchyGroupsInstanceIdHierarchyGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserHierarchyGroupsInstanceIdHierarchyGroupIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVocabularyRemoveInstanceIdVocabularyIdMutationKey() {
  return ['vocabulary-remove', '/vocabulary-remove/{InstanceId}/{VocabularyId}', 'POST'] as const
}

export function getPostVocabularyRemoveInstanceIdVocabularyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['vocabulary-remove']>[0],
  params2: Parameters<ReturnType<(typeof client)['vocabulary-remove']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVocabularyRemoveInstanceIdVocabularyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vocabulary-remove'](params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVocabularyRemoveInstanceIdVocabularyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['vocabulary-remove']>[0],
  params2: Parameters<ReturnType<(typeof client)['vocabulary-remove']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVocabularyRemoveInstanceIdVocabularyIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAgentStatusInstanceIdAgentStatusIdQueryKey(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
) {
  return ['agent-status', '/agent-status/{InstanceId}/{AgentStatusId}', params, params2] as const
}

export function getAgentStatusInstanceIdAgentStatusIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAgentStatusInstanceIdAgentStatusIdQueryKey>
  >({
    queryKey: getAgentStatusInstanceIdAgentStatusIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['agent-status'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAgentStatusInstanceIdAgentStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentStatusInstanceIdAgentStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAgentStatusInstanceIdAgentStatusIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAgentStatusInstanceIdAgentStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAgentStatusInstanceIdAgentStatusIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAgentStatusInstanceIdAgentStatusIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAgentStatusInstanceIdAgentStatusIdMutationKey() {
  return ['agent-status', '/agent-status/{InstanceId}/{AgentStatusId}', 'POST'] as const
}

export function getPostAgentStatusInstanceIdAgentStatusIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAgentStatusInstanceIdAgentStatusIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['agent-status'](params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAgentStatusInstanceIdAgentStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAgentStatusInstanceIdAgentStatusIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactsInstanceIdContactIdQueryKey(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
) {
  return ['contacts', '/contacts/{InstanceId}/{ContactId}', params, params2] as const
}

export function getContactsInstanceIdContactIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsInstanceIdContactIdQueryKey>
  >({
    queryKey: getContactsInstanceIdContactIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsInstanceIdContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsInstanceIdContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactsInstanceIdContactIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactsInstanceIdContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsInstanceIdContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactsInstanceIdContactIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactsInstanceIdContactIdMutationKey() {
  return ['contacts', '/contacts/{InstanceId}/{ContactId}', 'POST'] as const
}

export function getPostContactsInstanceIdContactIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsInstanceIdContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactsInstanceIdContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactsInstanceIdContactIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdAttributeAttributeTypeQueryKey(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
) {
  return ['instance', '/instance/{InstanceId}/attribute/{AttributeType}', params, params2] as const
}

export function getInstanceInstanceIdAttributeAttributeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdAttributeAttributeTypeQueryKey>
  >({
    queryKey: getInstanceInstanceIdAttributeAttributeTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        .attribute(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdAttributeAttributeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdAttributeAttributeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdAttributeAttributeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdAttributeAttributeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdAttributeAttributeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdAttributeAttributeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInstanceInstanceIdAttributeAttributeTypeMutationKey() {
  return ['instance', '/instance/{InstanceId}/attribute/{AttributeType}', 'POST'] as const
}

export function getPostInstanceInstanceIdAttributeAttributeTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstanceInstanceIdAttributeAttributeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).attribute(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstanceInstanceIdAttributeAttributeType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['attribute']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInstanceInstanceIdAttributeAttributeTypeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPhoneNumberPhoneNumberIdQueryKey(
  params: Parameters<(typeof client)['phone-number']>[0],
) {
  return ['phone-number', '/phone-number/{PhoneNumberId}', params] as const
}

export function getPhoneNumberPhoneNumberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumberPhoneNumberIdQueryKey>
  >({
    queryKey: getPhoneNumberPhoneNumberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-number'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumberPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPhoneNumberPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhoneNumberPhoneNumberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumberPhoneNumberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPhoneNumberPhoneNumberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPhoneNumberPhoneNumberIdMutationKey() {
  return ['phone-number', '/phone-number/{PhoneNumberId}', 'PUT'] as const
}

export function getPutPhoneNumberPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-number']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPhoneNumberPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPhoneNumberPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPhoneNumberPhoneNumberIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePhoneNumberPhoneNumberIdMutationKey() {
  return ['phone-number', '/phone-number/{PhoneNumberId}', 'DELETE'] as const
}

export function getDeletePhoneNumberPhoneNumberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-number']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneNumberPhoneNumberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneNumberPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneNumberPhoneNumberIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueuesInstanceIdQueueIdQueryKey(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return ['queues', '/queues/{InstanceId}/{QueueId}', params, params2] as const
}

export function getQueuesInstanceIdQueueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesInstanceIdQueueIdQueryKey>
  >({
    queryKey: getQueuesInstanceIdQueueIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQueuesInstanceIdQueueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueuesInstanceIdQueueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQueuesInstanceIdQueueIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQueuesInstanceIdQueueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueuesInstanceIdQueueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQueuesInstanceIdQueueIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueryKey(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
) {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}',
    params,
    params2,
  ] as const
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueryKey>
  >({
    queryKey: getRoutingProfilesInstanceIdRoutingProfileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['routing-profiles'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoutingProfilesInstanceIdRoutingProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoutingProfilesInstanceIdRoutingProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoutingProfilesInstanceIdRoutingProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoutingProfilesInstanceIdRoutingProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserHierarchyStructureInstanceIdQueryKey(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
) {
  return ['user-hierarchy-structure', '/user-hierarchy-structure/{InstanceId}', params] as const
}

export function getUserHierarchyStructureInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
  options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserHierarchyStructureInstanceIdQueryKey>
  >({
    queryKey: getUserHierarchyStructureInstanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-hierarchy-structure'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserHierarchyStructureInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserHierarchyStructureInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserHierarchyStructureInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserHierarchyStructureInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserHierarchyStructureInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserHierarchyStructureInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserHierarchyStructureInstanceIdMutationKey() {
  return ['user-hierarchy-structure', '/user-hierarchy-structure/{InstanceId}', 'POST'] as const
}

export function getPostUserHierarchyStructureInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['user-hierarchy-structure']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserHierarchyStructureInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['user-hierarchy-structure'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserHierarchyStructureInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserHierarchyStructureInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVocabularyInstanceIdVocabularyIdQueryKey(
  params: Parameters<typeof client.vocabulary>[0],
  params2: Parameters<ReturnType<typeof client.vocabulary>>[0],
) {
  return ['vocabulary', '/vocabulary/{InstanceId}/{VocabularyId}', params, params2] as const
}

export function getVocabularyInstanceIdVocabularyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vocabulary>[0],
  params2: Parameters<ReturnType<typeof client.vocabulary>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vocabulary>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVocabularyInstanceIdVocabularyIdQueryKey>
  >({
    queryKey: getVocabularyInstanceIdVocabularyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vocabulary(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVocabularyInstanceIdVocabularyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vocabulary>[0],
  params2: Parameters<ReturnType<typeof client.vocabulary>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVocabularyInstanceIdVocabularyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vocabulary>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVocabularyInstanceIdVocabularyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVocabularyInstanceIdVocabularyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vocabulary>[0],
  params2: Parameters<ReturnType<typeof client.vocabulary>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVocabularyInstanceIdVocabularyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vocabulary>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVocabularyInstanceIdVocabularyIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdApprovedOriginOriginMutationKey() {
  return ['instance', '/instance/{InstanceId}/approved-origin#origin', 'DELETE'] as const
}

export function getDeleteInstanceInstanceIdApprovedOriginOriginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>[0]
      options: Parameters<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceInstanceIdApprovedOriginOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['approved-origin#origin'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceIdApprovedOriginOrigin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.instance>['approved-origin#origin']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.instance>['approved-origin#origin']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInstanceInstanceIdApprovedOriginOriginMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdLambdaFunctionFunctionArnMutationKey() {
  return ['instance', '/instance/{InstanceId}/lambda-function#functionArn', 'DELETE'] as const
}

export function getDeleteInstanceInstanceIdLambdaFunctionFunctionArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceInstanceIdLambdaFunctionFunctionArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['lambda-function#functionArn'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceIdLambdaFunctionFunctionArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInstanceInstanceIdLambdaFunctionFunctionArnMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdLexBotBotNameLexRegionMutationKey() {
  return ['instance', '/instance/{InstanceId}/lex-bot#botName&lexRegion', 'DELETE'] as const
}

export function getDeleteInstanceInstanceIdLexBotBotNameLexRegionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceInstanceIdLexBotBotNameLexRegionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['lex-bot#botName&lexRegion'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceIdLexBotBotNameLexRegion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInstanceInstanceIdLexBotBotNameLexRegionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePhoneNumberPhoneNumberIdContactFlowInstanceIdMutationKey() {
  return [
    'phone-number',
    '/phone-number/{PhoneNumberId}/contact-flow#instanceId',
    'DELETE',
  ] as const
}

export function getDeletePhoneNumberPhoneNumberIdContactFlowInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['phone-number']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePhoneNumberPhoneNumberIdContactFlowInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'](params)[
        'contact-flow#instanceId'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePhoneNumberPhoneNumberIdContactFlowInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePhoneNumberPhoneNumberIdContactFlowInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesInstanceIdQueueIdDisassociateQuickConnectsMutationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/disassociate-quick-connects', 'POST'] as const
}

export function getPostQueuesInstanceIdQueueIdDisassociateQuickConnectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesInstanceIdQueueIdDisassociateQuickConnectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queues(params)(params2)
        ['disassociate-quick-connects'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesInstanceIdQueueIdDisassociateQuickConnects<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesInstanceIdQueueIdDisassociateQuickConnectsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesMutationKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/disassociate-queues',
    'POST',
  ] as const
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['routing-profiles'](params)(params2)[
        'disassociate-queues'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['routing-profiles']>
              >['disassociate-queues']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['routing-profiles']>
            >['disassociate-queues']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['routing-profiles']>
            >['disassociate-queues']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInstanceInstanceIdSecurityKeyAssociationIdMutationKey() {
  return ['instance', '/instance/{InstanceId}/security-key/{AssociationId}', 'DELETE'] as const
}

export function getDeleteInstanceInstanceIdSecurityKeyAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['security-key']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInstanceInstanceIdSecurityKeyAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .instance(params)
        ['security-key'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInstanceInstanceIdSecurityKeyAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['security-key']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInstanceInstanceIdSecurityKeyAssociationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInstanceIdUserIdContactMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}/contact', 'POST'] as const
}

export function getPostUsersInstanceIdUserIdContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['contact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['contact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInstanceIdUserIdContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)(params2).contact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInstanceIdUserIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['contact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['contact']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInstanceIdUserIdContactMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContactAttributesInstanceIdInitialContactIdQueryKey(
  params: Parameters<typeof client.contact.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contact.attributes>>[0],
) {
  return [
    'contact',
    '/contact/attributes/{InstanceId}/{InitialContactId}',
    params,
    params2,
  ] as const
}

export function getContactAttributesInstanceIdInitialContactIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contact.attributes>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactAttributesInstanceIdInitialContactIdQueryKey>
  >({
    queryKey: getContactAttributesInstanceIdInitialContactIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contact
        .attributes(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactAttributesInstanceIdInitialContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contact.attributes>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAttributesInstanceIdInitialContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactAttributesInstanceIdInitialContactIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactAttributesInstanceIdInitialContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contact.attributes>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactAttributesInstanceIdInitialContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactAttributesInstanceIdInitialContactIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMetricsCurrentInstanceIdMutationKey() {
  return ['metrics', '/metrics/current/{InstanceId}', 'POST'] as const
}

export function getPostMetricsCurrentInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.current>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metrics.current>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.current>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metrics.current>['post']>[0]
      options?: Parameters<ReturnType<typeof client.metrics.current>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsCurrentInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.current(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetricsCurrentInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.current>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metrics.current>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.current>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metrics.current>['post']>[0]
          options?: Parameters<ReturnType<typeof client.metrics.current>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetricsCurrentInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMetricsUserdataInstanceIdMutationKey() {
  return ['metrics', '/metrics/userdata/{InstanceId}', 'POST'] as const
}

export function getPostMetricsUserdataInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.userdata>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metrics.userdata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.userdata>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[0]
      options?: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsUserdataInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.userdata(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetricsUserdataInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.userdata>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metrics.userdata>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.userdata>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[0]
          options?: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetricsUserdataInstanceIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserFederateInstanceIdQueryKey(
  params: Parameters<typeof client.user.federate>[0],
) {
  return ['user', '/user/federate/{InstanceId}', params] as const
}

export function getUserFederateInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.federate>[0],
  options?: Parameters<ReturnType<typeof client.user.federate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserFederateInstanceIdQueryKey>
  >({
    queryKey: getUserFederateInstanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user
        .federate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserFederateInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.federate>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFederateInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.federate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserFederateInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserFederateInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.federate>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserFederateInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user.federate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserFederateInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMetricsHistoricalInstanceIdMutationKey() {
  return ['metrics', '/metrics/historical/{InstanceId}', 'POST'] as const
}

export function getPostMetricsHistoricalInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.historical>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metrics.historical>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.historical>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metrics.historical>['post']>[0]
      options?: Parameters<ReturnType<typeof client.metrics.historical>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsHistoricalInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.historical(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetricsHistoricalInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.historical>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metrics.historical>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.historical>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metrics.historical>['post']>[0]
          options?: Parameters<ReturnType<typeof client.metrics.historical>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetricsHistoricalInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMetricsDataMutationKey() {
  return ['metrics', '/metrics/data', 'POST'] as const
}

export function getPostMetricsDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.data.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metrics.data.post>[0]
      options?: Parameters<typeof client.metrics.data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetricsData<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.data.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.metrics.data.post>[0]
          options?: Parameters<typeof client.metrics.data.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetricsDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrafficDistributionIdQueryKey(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
) {
  return ['traffic-distribution', '/traffic-distribution/{Id}', params] as const
}

export function getTrafficDistributionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
  options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficDistributionIdQueryKey>
  >({
    queryKey: getTrafficDistributionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['traffic-distribution'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrafficDistributionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficDistributionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrafficDistributionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrafficDistributionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficDistributionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrafficDistributionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTrafficDistributionIdMutationKey() {
  return ['traffic-distribution', '/traffic-distribution/{Id}', 'PUT'] as const
}

export function getPutTrafficDistributionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['traffic-distribution']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTrafficDistributionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['traffic-distribution'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTrafficDistributionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTrafficDistributionIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdApprovedOriginsQueryKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/approved-origins', params, keyArgs] as const
}

export function getInstanceInstanceIdApprovedOriginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdApprovedOriginsQueryKey>
  >({
    queryKey: getInstanceInstanceIdApprovedOriginsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['approved-origins'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdApprovedOrigins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdApprovedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdApprovedOriginsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdApprovedOrigins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdApprovedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdApprovedOriginsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdBotsLexVersionQueryKey(
  params: Parameters<typeof client.instance>[0],
  options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/bots#lexVersion', params, keyArgs] as const
}

export function getInstanceInstanceIdBotsLexVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdBotsLexVersionQueryKey>
  >({
    queryKey: getInstanceInstanceIdBotsLexVersionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['bots#lexVersion'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdBotsLexVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdBotsLexVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInstanceInstanceIdBotsLexVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdBotsLexVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdBotsLexVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdBotsLexVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactFlowModulesSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['contact-flow-modules-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'contact-flow-modules-summary',
    '/contact-flow-modules-summary/{InstanceId}',
    params,
    keyArgs,
  ] as const
}

export function getContactFlowModulesSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactFlowModulesSummaryInstanceIdQueryKey>
  >({
    queryKey: getContactFlowModulesSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['contact-flow-modules-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactFlowModulesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowModulesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactFlowModulesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactFlowModulesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowModulesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactFlowModulesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContactFlowsSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['contact-flows-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact-flows-summary', '/contact-flows-summary/{InstanceId}', params, keyArgs] as const
}

export function getContactFlowsSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactFlowsSummaryInstanceIdQueryKey>
  >({
    queryKey: getContactFlowsSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['contact-flows-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContactFlowsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContactFlowsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContactFlowsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactFlowsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContactFlowsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDefaultVocabularySummaryInstanceIdMutationKey() {
  return ['default-vocabulary-summary', '/default-vocabulary-summary/{InstanceId}', 'POST'] as const
}

export function getPostDefaultVocabularySummaryInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['default-vocabulary-summary']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDefaultVocabularySummaryInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['default-vocabulary-summary'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDefaultVocabularySummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['default-vocabulary-summary']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDefaultVocabularySummaryInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHoursOfOperationsSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['hours-of-operations-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hours-of-operations-summary',
    '/hours-of-operations-summary/{InstanceId}',
    params,
    keyArgs,
  ] as const
}

export function getHoursOfOperationsSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHoursOfOperationsSummaryInstanceIdQueryKey>
  >({
    queryKey: getHoursOfOperationsSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['hours-of-operations-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHoursOfOperationsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoursOfOperationsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHoursOfOperationsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHoursOfOperationsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHoursOfOperationsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHoursOfOperationsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdAttributesQueryKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/attributes', params, keyArgs] as const
}

export function getInstanceInstanceIdAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdAttributesQueryKey>
  >({
    queryKey: getInstanceInstanceIdAttributesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        .attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdStorageConfigsResourceTypeQueryKey(
  params: Parameters<typeof client.instance>[0],
  options: Parameters<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instance',
    '/instance/{InstanceId}/storage-configs#resourceType',
    params,
    keyArgs,
  ] as const
}

export function getInstanceInstanceIdStorageConfigsResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: Parameters<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdStorageConfigsResourceTypeQueryKey>
  >({
    queryKey: getInstanceInstanceIdStorageConfigsResourceTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['storage-configs#resourceType'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdStorageConfigsResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdStorageConfigsResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.instance>['storage-configs#resourceType']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInstanceInstanceIdStorageConfigsResourceTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdStorageConfigsResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdStorageConfigsResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.instance>['storage-configs#resourceType']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdStorageConfigsResourceTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdLambdaFunctionsQueryKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/lambda-functions', params, keyArgs] as const
}

export function getInstanceInstanceIdLambdaFunctionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdLambdaFunctionsQueryKey>
  >({
    queryKey: getInstanceInstanceIdLambdaFunctionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['lambda-functions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdLambdaFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdLambdaFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdLambdaFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdLambdaFunctions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdLambdaFunctionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdLambdaFunctionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdLexBotsQueryKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/lex-bots', params, keyArgs] as const
}

export function getInstanceInstanceIdLexBotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdLexBotsQueryKey>
  >({
    queryKey: getInstanceInstanceIdLexBotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['lex-bots'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdLexBots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdLexBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdLexBotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdLexBots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdLexBotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdLexBotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPhoneNumbersSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['phone-numbers-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-numbers-summary', '/phone-numbers-summary/{InstanceId}', params, keyArgs] as const
}

export function getPhoneNumbersSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPhoneNumbersSummaryInstanceIdQueryKey>
  >({
    queryKey: getPhoneNumbersSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['phone-numbers-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePhoneNumbersSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPhoneNumbersSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePhoneNumbersSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPhoneNumbersSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPhoneNumbersSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPhoneNumberListMutationKey() {
  return ['phone-number', '/phone-number/list', 'POST'] as const
}

export function getPostPhoneNumberListMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-number']['list']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumberListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number'].list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumberList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['list']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number']['list']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-number']['list']['post']>[0]
          options?: Parameters<(typeof client)['phone-number']['list']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumberListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPromptsSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['prompts-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prompts-summary', '/prompts-summary/{InstanceId}', params, keyArgs] as const
}

export function getPromptsSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['prompts-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPromptsSummaryInstanceIdQueryKey>
  >({
    queryKey: getPromptsSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['prompts-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePromptsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['prompts-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPromptsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPromptsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePromptsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['prompts-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPromptsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPromptsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQueuesInstanceIdQueueIdQuickConnectsQueryKey(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'queues',
    '/queues/{InstanceId}/{QueueId}/quick-connects',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getQueuesInstanceIdQueueIdQuickConnectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesInstanceIdQueueIdQuickConnectsQueryKey>
  >({
    queryKey: getQueuesInstanceIdQueueIdQuickConnectsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)(params2)
        ['quick-connects'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQueuesInstanceIdQueueIdQuickConnects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueuesInstanceIdQueueIdQuickConnectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQueuesInstanceIdQueueIdQuickConnectsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQueuesInstanceIdQueueIdQuickConnects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueuesInstanceIdQueueIdQuickConnectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQueuesInstanceIdQueueIdQuickConnectsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getQueuesSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['queues-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues-summary', '/queues-summary/{InstanceId}', params, keyArgs] as const
}

export function getQueuesSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['queues-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesSummaryInstanceIdQueryKey>
  >({
    queryKey: getQueuesSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['queues-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQueuesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['queues-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueuesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQueuesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQueuesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['queues-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueuesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQueuesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey>
  >({
    queryKey: getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['routing-profiles'](params)(params2).queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoutingProfilesInstanceIdRoutingProfileIdQueues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoutingProfilesInstanceIdRoutingProfileIdQueues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdQueuesMutationKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
    'POST',
  ] as const
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdQueuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingProfilesInstanceIdRoutingProfileIdQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['routing-profiles'](params)(params2).queues.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdQueues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoutingProfilesInstanceIdRoutingProfileIdQueuesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoutingProfilesSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['routing-profiles-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'routing-profiles-summary',
    '/routing-profiles-summary/{InstanceId}',
    params,
    keyArgs,
  ] as const
}

export function getRoutingProfilesSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoutingProfilesSummaryInstanceIdQueryKey>
  >({
    queryKey: getRoutingProfilesSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['routing-profiles-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoutingProfilesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingProfilesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoutingProfilesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoutingProfilesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingProfilesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoutingProfilesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInstanceInstanceIdSecurityKeysQueryKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/security-keys', params, keyArgs] as const
}

export function getInstanceInstanceIdSecurityKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInstanceInstanceIdSecurityKeysQueryKey>
  >({
    queryKey: getInstanceInstanceIdSecurityKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .instance(params)
        ['security-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInstanceInstanceIdSecurityKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdSecurityKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInstanceInstanceIdSecurityKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInstanceInstanceIdSecurityKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInstanceInstanceIdSecurityKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInstanceInstanceIdSecurityKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey(
  params: Parameters<(typeof client)['security-profiles-permissions']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles-permissions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'security-profiles-permissions',
    '/security-profiles-permissions/{InstanceId}/{SecurityProfileId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-permissions']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles-permissions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey>
  >({
    queryKey: getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-profiles-permissions'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityProfilesPermissionsInstanceIdSecurityProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-permissions']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles-permissions']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecurityProfilesPermissionsInstanceIdSecurityProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-permissions']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles-permissions']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSecurityProfilesSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['security-profiles-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'security-profiles-summary',
    '/security-profiles-summary/{InstanceId}',
    params,
    keyArgs,
  ] as const
}

export function getSecurityProfilesSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityProfilesSummaryInstanceIdQueryKey>
  >({
    queryKey: getSecurityProfilesSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['security-profiles-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityProfilesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecurityProfilesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecurityProfilesSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityProfilesSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecurityProfilesSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTrafficDistributionGroupsQueryKey(
  options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-distribution-groups', '/traffic-distribution-groups', keyArgs] as const
}

export function getTrafficDistributionGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficDistributionGroupsQueryKey>
  >({
    queryKey: getTrafficDistributionGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['traffic-distribution-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTrafficDistributionGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficDistributionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTrafficDistributionGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrafficDistributionGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficDistributionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTrafficDistributionGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserHierarchyGroupsSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['user-hierarchy-groups-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'user-hierarchy-groups-summary',
    '/user-hierarchy-groups-summary/{InstanceId}',
    params,
    keyArgs,
  ] as const
}

export function getUserHierarchyGroupsSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserHierarchyGroupsSummaryInstanceIdQueryKey>
  >({
    queryKey: getUserHierarchyGroupsSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-hierarchy-groups-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserHierarchyGroupsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserHierarchyGroupsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserHierarchyGroupsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserHierarchyGroupsSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserHierarchyGroupsSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserHierarchyGroupsSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersSummaryInstanceIdQueryKey(
  params: Parameters<(typeof client)['users-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users-summary', '/users-summary/{InstanceId}', params, keyArgs] as const
}

export function getUsersSummaryInstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['users-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSummaryInstanceIdQueryKey>
  >({
    queryKey: getUsersSummaryInstanceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users-summary'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['users-summary']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersSummaryInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['users-summary']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSummaryInstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersSummaryInstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContactMonitorMutationKey() {
  return ['contact', '/contact/monitor', 'POST'] as const
}

export function getPostContactMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.monitor.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.monitor.post>[0]
      options?: Parameters<typeof client.contact.monitor.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.monitor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.monitor.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact.monitor.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact.monitor.post>[0]
          options?: Parameters<typeof client.contact.monitor.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactMonitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUsersInstanceIdUserIdStatusMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}/status', 'PUT'] as const
}

export function getPutUsersInstanceIdUserIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersInstanceIdUserIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)(params2).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersInstanceIdUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['status']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersInstanceIdUserIdStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInstanceInstanceIdReplicateMutationKey() {
  return ['instance', '/instance/{InstanceId}/replicate', 'POST'] as const
}

export function getPostInstanceInstanceIdReplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['replicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.instance>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.instance>['replicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInstanceInstanceIdReplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.instance(params).replicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInstanceInstanceIdReplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['replicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.instance>['replicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInstanceInstanceIdReplicateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactResumeRecordingMutationKey() {
  return ['contact', '/contact/resume-recording', 'POST'] as const
}

export function getPostContactResumeRecordingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['resume-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['resume-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['resume-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['resume-recording']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactResumeRecordingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['resume-recording'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactResumeRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['resume-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['resume-recording']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['resume-recording']['post']>[0]
          options?: Parameters<(typeof client.contact)['resume-recording']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactResumeRecordingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPhoneNumberSearchAvailableMutationKey() {
  return ['phone-number', '/phone-number/search-available', 'POST'] as const
}

export function getPostPhoneNumberSearchAvailableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['search-available']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number']['search-available']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['phone-number']['search-available']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['search-available']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneNumberSearchAvailableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['phone-number']['search-available'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPhoneNumberSearchAvailable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['search-available']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['phone-number']['search-available']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['phone-number']['search-available']['post']>[0]
          options?: Parameters<(typeof client)['phone-number']['search-available']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPhoneNumberSearchAvailableMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchQueuesMutationKey() {
  return ['search-queues', '/search-queues', 'POST'] as const
}

export function getPostSearchQueuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-queues']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['search-queues']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['search-queues']['post']>[0]
      options?: Parameters<(typeof client)['search-queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['search-queues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchQueues<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-queues']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search-queues']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['search-queues']['post']>[0]
          options?: Parameters<(typeof client)['search-queues']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchQueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchRoutingProfilesMutationKey() {
  return ['search-routing-profiles', '/search-routing-profiles', 'POST'] as const
}

export function getPostSearchRoutingProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search-routing-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['search-routing-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['search-routing-profiles']['post']>[0]
      options?: Parameters<(typeof client)['search-routing-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchRoutingProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['search-routing-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchRoutingProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search-routing-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search-routing-profiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['search-routing-profiles']['post']>[0]
          options?: Parameters<(typeof client)['search-routing-profiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchRoutingProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchSecurityProfilesMutationKey() {
  return ['search-security-profiles', '/search-security-profiles', 'POST'] as const
}

export function getPostSearchSecurityProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search-security-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['search-security-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['search-security-profiles']['post']>[0]
      options?: Parameters<(typeof client)['search-security-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchSecurityProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['search-security-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchSecurityProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search-security-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search-security-profiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['search-security-profiles']['post']>[0]
          options?: Parameters<(typeof client)['search-security-profiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchSecurityProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchUsersMutationKey() {
  return ['search-users', '/search-users', 'POST'] as const
}

export function getPostSearchUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['search-users']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['search-users']['post']>[0]
      options?: Parameters<(typeof client)['search-users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['search-users'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-users']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search-users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['search-users']['post']>[0]
          options?: Parameters<(typeof client)['search-users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVocabularySummaryInstanceIdMutationKey() {
  return ['vocabulary-summary', '/vocabulary-summary/{InstanceId}', 'POST'] as const
}

export function getPostVocabularySummaryInstanceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vocabulary-summary']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['vocabulary-summary']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['vocabulary-summary']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVocabularySummaryInstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vocabulary-summary'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVocabularySummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vocabulary-summary']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['vocabulary-summary']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['vocabulary-summary']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVocabularySummaryInstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutContactChatMutationKey() {
  return ['contact', '/contact/chat', 'PUT'] as const
}

export function getPutContactChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.chat.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.chat.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.chat.put>[0]
      options?: Parameters<typeof client.contact.chat.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.chat.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactChat<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.chat.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact.chat.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact.chat.put>[0]
          options?: Parameters<typeof client.contact.chat.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactStartRecordingMutationKey() {
  return ['contact', '/contact/start-recording', 'POST'] as const
}

export function getPostContactStartRecordingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['start-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['start-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['start-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['start-recording']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactStartRecordingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['start-recording'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactStartRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['start-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['start-recording']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['start-recording']['post']>[0]
          options?: Parameters<(typeof client.contact)['start-recording']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactStartRecordingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactStartStreamingMutationKey() {
  return ['contact', '/contact/start-streaming', 'POST'] as const
}

export function getPostContactStartStreamingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['start-streaming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['start-streaming']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['start-streaming']['post']>[0]
      options?: Parameters<(typeof client.contact)['start-streaming']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactStartStreamingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['start-streaming'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactStartStreaming<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['start-streaming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['start-streaming']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['start-streaming']['post']>[0]
          options?: Parameters<(typeof client.contact)['start-streaming']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactStartStreamingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutContactOutboundVoiceMutationKey() {
  return ['contact', '/contact/outbound-voice', 'PUT'] as const
}

export function getPutContactOutboundVoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['outbound-voice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['outbound-voice']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['outbound-voice']['put']>[0]
      options?: Parameters<(typeof client.contact)['outbound-voice']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactOutboundVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['outbound-voice'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactOutboundVoice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['outbound-voice']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['outbound-voice']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['outbound-voice']['put']>[0]
          options?: Parameters<(typeof client.contact)['outbound-voice']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactOutboundVoiceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutContactTaskMutationKey() {
  return ['contact', '/contact/task', 'PUT'] as const
}

export function getPutContactTaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.task.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.task.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.task.put>[0]
      options?: Parameters<typeof client.contact.task.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.task.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContactTask<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.task.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact.task.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact.task.put>[0]
          options?: Parameters<typeof client.contact.task.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactStopMutationKey() {
  return ['contact', '/contact/stop', 'POST'] as const
}

export function getPostContactStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.stop.post>[0]
      options?: Parameters<typeof client.contact.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactStop<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact.stop.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact.stop.post>[0]
          options?: Parameters<typeof client.contact.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactStopRecordingMutationKey() {
  return ['contact', '/contact/stop-recording', 'POST'] as const
}

export function getPostContactStopRecordingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['stop-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['stop-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['stop-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['stop-recording']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactStopRecordingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['stop-recording'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactStopRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['stop-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['stop-recording']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['stop-recording']['post']>[0]
          options?: Parameters<(typeof client.contact)['stop-recording']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactStopRecordingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactStopStreamingMutationKey() {
  return ['contact', '/contact/stop-streaming', 'POST'] as const
}

export function getPostContactStopStreamingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['stop-streaming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['stop-streaming']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['stop-streaming']['post']>[0]
      options?: Parameters<(typeof client.contact)['stop-streaming']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactStopStreamingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['stop-streaming'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactStopStreaming<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['stop-streaming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['stop-streaming']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['stop-streaming']['post']>[0]
          options?: Parameters<(typeof client.contact)['stop-streaming']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactStopStreamingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactSuspendRecordingMutationKey() {
  return ['contact', '/contact/suspend-recording', 'POST'] as const
}

export function getPostContactSuspendRecordingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['suspend-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['suspend-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.contact)['suspend-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['suspend-recording']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactSuspendRecordingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['suspend-recording'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactSuspendRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['suspend-recording']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.contact)['suspend-recording']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.contact)['suspend-recording']['post']>[0]
          options?: Parameters<(typeof client.contact)['suspend-recording']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactSuspendRecordingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactTransferMutationKey() {
  return ['contact', '/contact/transfer', 'POST'] as const
}

export function getPostContactTransferMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.transfer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.transfer.post>[0]
      options?: Parameters<typeof client.contact.transfer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.transfer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact.transfer.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact.transfer.post>[0]
          options?: Parameters<typeof client.contact.transfer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactTransferMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactAttributesMutationKey() {
  return ['contact', '/contact/attributes', 'POST'] as const
}

export function getPostContactAttributesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.attributes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.attributes.post>[0]
      options?: Parameters<typeof client.contact.attributes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.attributes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.contact.attributes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.contact.attributes.post>[0]
          options?: Parameters<typeof client.contact.attributes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactFlowsInstanceIdContactFlowIdContentMutationKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}/content', 'POST'] as const
}

export function getPostContactFlowsInstanceIdContactFlowIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactFlowsInstanceIdContactFlowIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flows'](params)(params2).content.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostContactFlowsInstanceIdContactFlowIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactFlowsInstanceIdContactFlowIdContentMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactFlowsInstanceIdContactFlowIdMetadataMutationKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}/metadata', 'POST'] as const
}

export function getPostContactFlowsInstanceIdContactFlowIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactFlowsInstanceIdContactFlowIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flows'](params)(params2).metadata.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostContactFlowsInstanceIdContactFlowIdMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactFlowsInstanceIdContactFlowIdMetadataMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactFlowModulesInstanceIdContactFlowModuleIdContentMutationKey() {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/content',
    'POST',
  ] as const
}

export function getPostContactFlowModulesInstanceIdContactFlowModuleIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactFlowModulesInstanceIdContactFlowModuleIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flow-modules'](params)(params2).content.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostContactFlowModulesInstanceIdContactFlowModuleIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostContactFlowModulesInstanceIdContactFlowModuleIdContentMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactFlowModulesInstanceIdContactFlowModuleIdMetadataMutationKey() {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/metadata',
    'POST',
  ] as const
}

export function getPostContactFlowModulesInstanceIdContactFlowModuleIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactFlowModulesInstanceIdContactFlowModuleIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flow-modules'](params)(params2).metadata.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostContactFlowModulesInstanceIdContactFlowModuleIdMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostContactFlowModulesInstanceIdContactFlowModuleIdMetadataMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactFlowsInstanceIdContactFlowIdNameMutationKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}/name', 'POST'] as const
}

export function getPostContactFlowsInstanceIdContactFlowIdNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactFlowsInstanceIdContactFlowIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['contact-flows'](params)(params2).name.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostContactFlowsInstanceIdContactFlowIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactFlowsInstanceIdContactFlowIdNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostContactScheduleMutationKey() {
  return ['contact', '/contact/schedule', 'POST'] as const
}

export function getPostContactScheduleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.schedule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.schedule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.schedule.post>[0]
      options?: Parameters<typeof client.contact.schedule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContactSchedule<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.schedule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.contact.schedule.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.contact.schedule.post>[0]
          options?: Parameters<typeof client.contact.schedule.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContactScheduleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutContactParticipantRoleConfigInstanceIdContactIdMutationKey() {
  return ['contact', '/contact/participant-role-config/{InstanceId}/{ContactId}', 'PUT'] as const
}

export function getPutContactParticipantRoleConfigInstanceIdContactIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.contact)['participant-role-config']>[0],
  params2: Parameters<ReturnType<(typeof client.contact)['participant-role-config']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContactParticipantRoleConfigInstanceIdContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact['participant-role-config'](params)(params2).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutContactParticipantRoleConfigInstanceIdContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.contact)['participant-role-config']>[0],
  params2: Parameters<ReturnType<(typeof client.contact)['participant-role-config']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutContactParticipantRoleConfigInstanceIdContactIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesInstanceIdQueueIdHoursOfOperationMutationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/hours-of-operation', 'POST'] as const
}

export function getPostQueuesInstanceIdQueueIdHoursOfOperationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesInstanceIdQueueIdHoursOfOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queues(params)(params2)
        ['hours-of-operation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesInstanceIdQueueIdHoursOfOperation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesInstanceIdQueueIdHoursOfOperationMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesInstanceIdQueueIdMaxContactsMutationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/max-contacts', 'POST'] as const
}

export function getPostQueuesInstanceIdQueueIdMaxContactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesInstanceIdQueueIdMaxContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queues(params)(params2)
        ['max-contacts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesInstanceIdQueueIdMaxContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesInstanceIdQueueIdMaxContactsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesInstanceIdQueueIdNameMutationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/name', 'POST'] as const
}

export function getPostQueuesInstanceIdQueueIdNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['name']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['name']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesInstanceIdQueueIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(params)(params2).name.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesInstanceIdQueueIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['name']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['name']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesInstanceIdQueueIdNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesInstanceIdQueueIdOutboundCallerConfigMutationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/outbound-caller-config', 'POST'] as const
}

export function getPostQueuesInstanceIdQueueIdOutboundCallerConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesInstanceIdQueueIdOutboundCallerConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queues(params)(params2)
        ['outbound-caller-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesInstanceIdQueueIdOutboundCallerConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesInstanceIdQueueIdOutboundCallerConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesInstanceIdQueueIdStatusMutationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/status', 'POST'] as const
}

export function getPostQueuesInstanceIdQueueIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesInstanceIdQueueIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(params)(params2).status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesInstanceIdQueueIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['status']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesInstanceIdQueueIdStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuickConnectsInstanceIdQuickConnectIdConfigMutationKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}/{QuickConnectId}/config', 'POST'] as const
}

export function getPostQuickConnectsInstanceIdQuickConnectIdConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuickConnectsInstanceIdQuickConnectIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['quick-connects'](params)(params2).config.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostQuickConnectsInstanceIdQuickConnectIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuickConnectsInstanceIdQuickConnectIdConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQuickConnectsInstanceIdQuickConnectIdNameMutationKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}/{QuickConnectId}/name', 'POST'] as const
}

export function getPostQuickConnectsInstanceIdQuickConnectIdNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuickConnectsInstanceIdQuickConnectIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['quick-connects'](params)(params2).name.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostQuickConnectsInstanceIdQuickConnectIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuickConnectsInstanceIdQuickConnectIdNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdConcurrencyMutationKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/concurrency',
    'POST',
  ] as const
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdConcurrencyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingProfilesInstanceIdRoutingProfileIdConcurrencyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['routing-profiles'](params)(params2).concurrency.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostRoutingProfilesInstanceIdRoutingProfileIdConcurrencyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueMutationKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/default-outbound-queue',
    'POST',
  ] as const
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['routing-profiles']>
        >['default-outbound-queue']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['routing-profiles']>
          >['default-outbound-queue']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client)['routing-profiles']>
        >['default-outbound-queue']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client)['routing-profiles']>
        >['default-outbound-queue']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['routing-profiles'](params)(params2)[
        'default-outbound-queue'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['routing-profiles']>
        >['default-outbound-queue']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['routing-profiles']>
              >['default-outbound-queue']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client)['routing-profiles']>
            >['default-outbound-queue']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['routing-profiles']>
            >['default-outbound-queue']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdNameMutationKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/name',
    'POST',
  ] as const
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingProfilesInstanceIdRoutingProfileIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['routing-profiles'](params)(params2).name.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoutingProfilesInstanceIdRoutingProfileIdNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInstanceIdUserIdHierarchyMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}/hierarchy', 'POST'] as const
}

export function getPostUsersInstanceIdUserIdHierarchyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInstanceIdUserIdHierarchyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)(params2).hierarchy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInstanceIdUserIdHierarchy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInstanceIdUserIdHierarchyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserHierarchyGroupsInstanceIdHierarchyGroupIdNameMutationKey() {
  return [
    'user-hierarchy-groups',
    '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}/name',
    'POST',
  ] as const
}

export function getPostUserHierarchyGroupsInstanceIdHierarchyGroupIdNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserHierarchyGroupsInstanceIdHierarchyGroupIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['user-hierarchy-groups'](params)(params2).name.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostUserHierarchyGroupsInstanceIdHierarchyGroupIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserHierarchyGroupsInstanceIdHierarchyGroupIdNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInstanceIdUserIdIdentityInfoMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}/identity-info', 'POST'] as const
}

export function getPostUsersInstanceIdUserIdIdentityInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInstanceIdUserIdIdentityInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)(params2)
        ['identity-info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInstanceIdUserIdIdentityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>>['identity-info']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInstanceIdUserIdIdentityInfoMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInstanceIdUserIdPhoneConfigMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}/phone-config', 'POST'] as const
}

export function getPostUsersInstanceIdUserIdPhoneConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInstanceIdUserIdPhoneConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)(params2)
        ['phone-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInstanceIdUserIdPhoneConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>>['phone-config']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInstanceIdUserIdPhoneConfigMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInstanceIdUserIdRoutingProfileMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}/routing-profile', 'POST'] as const
}

export function getPostUsersInstanceIdUserIdRoutingProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInstanceIdUserIdRoutingProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)(params2)
        ['routing-profile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInstanceIdUserIdRoutingProfile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInstanceIdUserIdRoutingProfileMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersInstanceIdUserIdSecurityProfilesMutationKey() {
  return ['users', '/users/{InstanceId}/{UserId}/security-profiles', 'POST'] as const
}

export function getPostUsersInstanceIdUserIdSecurityProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInstanceIdUserIdSecurityProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)(params2)
        ['security-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersInstanceIdUserIdSecurityProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersInstanceIdUserIdSecurityProfilesMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
