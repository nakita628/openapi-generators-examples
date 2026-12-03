import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client
        .instance(toValue(params))
        ['approved-origin'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client.instance(toValue(params)).bot.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client.instance(toValue(params)).bot.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['default-vocabulary']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['default-vocabulary']>>[0]>,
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
      const { data, error } = await client['default-vocabulary'](toValue(params))(
        toValue(params2),
      ).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['default-vocabulary']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['default-vocabulary']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client
        .instance(toValue(params))
        ['storage-config'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client
        .instance(toValue(params))
        ['lambda-function'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client.instance(toValue(params))['lex-bot'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>) {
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
      const { data, error } = await client['phone-number'](toValue(params))['contact-flow'].put(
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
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
        .queues(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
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
      const { data, error } = await client['routing-profiles'](toValue(params))(toValue(params2))[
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<(typeof client)['routing-profiles']>
              >['associate-queues']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['routing-profiles']>
              >['associate-queues']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client
        .instance(toValue(params))
        ['security-key'].put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent-status', '/agent-status/{InstanceId}', toValue(params), keyArgs] as const
}

export function getAgentStatusInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentStatusInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['agent-status'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentStatusInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgentStatusInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['agent-status'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>) {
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
      const { data, error } = await client['agent-status'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>) {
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
      const { data, error } = await client['contact-flows'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>) {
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
      const { data, error } = await client['contact-flow-modules'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>) {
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
      const { data, error } = await client['hours-of-operations'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInstanceQueryOptions(options?: Parameters<typeof client.instance.get>[0]) {
  return {
    queryKey: getInstanceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.instance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInstance<
  TData = Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
          ReturnType<typeof getInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.instance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInstanceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.instance.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.instance.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.instance.put>[0]
            options?: Parameters<typeof client.instance.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getInstanceInstanceIdIntegrationAssociationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdIntegrationAssociationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['integration-associations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdIntegrationAssociationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInstanceInstanceIdIntegrationAssociationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['integration-associations'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
        .instance(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.instance>['integration-associations']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.instance>['integration-associations']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>) {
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
      const { data, error } = await client.queues(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQueuesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quick-connects', '/quick-connects/{InstanceId}', toValue(params), keyArgs] as const
}

export function getQuickConnectsInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuickConnectsInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['quick-connects'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuickConnectsInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuickConnectsInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['quick-connects'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>) {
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
      const { data, error } = await client['quick-connects'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>) {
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
      const { data, error } = await client['routing-profiles'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules/{InstanceId}', toValue(params), keyArgs] as const
}

export function getRulesInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getRulesInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRulesInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRulesInstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRulesInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRulesInstanceIdMutationKey() {
  return ['rules', '/rules/{InstanceId}', 'POST'] as const
}

export function getPostRulesInstanceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>) {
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
      const { data, error } = await client.rules(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>) {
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
      const { data, error } = await client['security-profiles'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/task/template', toValue(params), keyArgs] as const
}

export function getInstanceInstanceIdTaskTemplateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdTaskTemplateQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        .task.template.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdTaskTemplateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdTaskTemplateQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          .task.template.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client
        .instance(toValue(params))
        .task.template.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['integration-associations'](toValue(params2))
        ['use-cases'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['integration-associations'](toValue(params2))
          ['use-cases'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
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
        .instance(toValue(params))
        ['integration-associations'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>) {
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
      const { data, error } = await client['user-hierarchy-groups'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.vocabulary>[0]>) {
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
      const { data, error } = await client.vocabulary(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.vocabulary>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
) {
  return [
    'contact-flows',
    '/contact-flows/{InstanceId}/{ContactFlowId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContactFlowsInstanceIdContactFlowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactFlowsInstanceIdContactFlowIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contact-flows'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactFlowsInstanceIdContactFlowIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactFlowsInstanceIdContactFlowIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contact-flows'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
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
      const { data, error } = await client['contact-flows'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
) {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContactFlowModulesInstanceIdContactFlowModuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contact-flow-modules'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContactFlowModulesInstanceIdContactFlowModuleIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contact-flow-modules'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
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
      const { data, error } = await client['contact-flow-modules'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0]>,
) {
  return [
    'hours-of-operations',
    '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getHoursOfOperationsInstanceIdHoursOfOperationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['hours-of-operations'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHoursOfOperationsInstanceIdHoursOfOperationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['hours-of-operations'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0]>,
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
      const { data, error } = await client['hours-of-operations'](toValue(params))(
        toValue(params2),
      ).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0]>,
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
      const { data, error } = await client['hours-of-operations'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getInstanceInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
) {
  return ['instance', '/instance/{InstanceId}', toValue(params)] as const
}

export function getInstanceInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInstanceInstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client.instance(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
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
        .instance(toValue(params))
        ['integration-associations'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
) {
  return [
    'quick-connects',
    '/quick-connects/{InstanceId}/{QuickConnectId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getQuickConnectsInstanceIdQuickConnectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuickConnectsInstanceIdQuickConnectIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['quick-connects'](toValue(params))(toValue(params2)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuickConnectsInstanceIdQuickConnectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuickConnectsInstanceIdQuickConnectIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['quick-connects'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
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
      const { data, error } = await client['quick-connects'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rules>>[0]>,
) {
  return ['rules', '/rules/{InstanceId}/{RuleId}', toValue(params), toValue(params2)] as const
}

export function getRulesInstanceIdRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rules>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['get']>[0],
) {
  return {
    queryKey: computed(() => getRulesInstanceIdRuleIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rules(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rules>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRulesInstanceIdRuleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRulesInstanceIdRuleIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rules(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rules>>[0]>,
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
      const { data, error } = await client
        .rules(toValue(params))(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rules>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rules>>[0]>,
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
      const { data, error } = await client
        .rules(toValue(params))(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.rules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.rules>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['security-profiles']>>[0]>,
) {
  return [
    'security-profiles',
    '/security-profiles/{InstanceId}/{SecurityProfileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSecurityProfilesInstanceIdSecurityProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['security-profiles']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getSecurityProfilesInstanceIdSecurityProfileIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['security-profiles'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['security-profiles']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSecurityProfilesInstanceIdSecurityProfileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSecurityProfilesInstanceIdSecurityProfileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['security-profiles'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['security-profiles']>>[0]>,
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
      const { data, error } = await client['security-profiles'](toValue(params))(
        toValue(params2),
      ).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['security-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['security-profiles']>>[0]>,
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
      const { data, error } = await client['security-profiles'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['security-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['task']['template']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instance',
    '/instance/{InstanceId}/task/template/{TaskTemplateId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['task']['template']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        .task.template(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['task']['template']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInstanceInstanceIdTaskTemplateTaskTemplateIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          .task.template(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['task']['template']>[0]>,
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
        .instance(toValue(params))
        .task.template(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['task']['template']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['task']['template']>[0]>,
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
        .instance(toValue(params))
        .task.template(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['task']['template']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution-group']>[0]>,
) {
  return [
    'traffic-distribution-group',
    '/traffic-distribution-group/{TrafficDistributionGroupId}',
    toValue(params),
  ] as const
}

export function getTrafficDistributionGroupTrafficDistributionGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution-group']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['traffic-distribution-group'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution-group']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getTrafficDistributionGroupTrafficDistributionGroupIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['traffic-distribution-group'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution-group']>[0]>) {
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
      const { data, error } = await client['traffic-distribution-group'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution-group']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['traffic-distribution-group']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['traffic-distribution-group']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
    >[0]
  >,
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
        .instance(toValue(params))
        ['integration-associations'](toValue(params2))
        ['use-cases'](toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.instance>['integration-associations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
) {
  return ['users', '/users/{InstanceId}/{UserId}', toValue(params), toValue(params2)] as const
}

export function getUsersInstanceIdUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersInstanceIdUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersInstanceIdUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersInstanceIdUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0]>,
) {
  return [
    'user-hierarchy-groups',
    '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-hierarchy-groups'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUserHierarchyGroupsInstanceIdHierarchyGroupIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-hierarchy-groups'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0]>,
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
      const { data, error } = await client['user-hierarchy-groups'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['vocabulary-remove']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['vocabulary-remove']>>[0]>,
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
      const { data, error } = await client['vocabulary-remove'](toValue(params))(
        toValue(params2),
      ).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['vocabulary-remove']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['vocabulary-remove']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['agent-status']>>[0]>,
) {
  return [
    'agent-status',
    '/agent-status/{InstanceId}/{AgentStatusId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAgentStatusInstanceIdAgentStatusIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['agent-status']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAgentStatusInstanceIdAgentStatusIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['agent-status'](toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['agent-status']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAgentStatusInstanceIdAgentStatusIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAgentStatusInstanceIdAgentStatusIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['agent-status'](toValue(params))(toValue(params2)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['agent-status']>>[0]>,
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
      const { data, error } = await client['agent-status'](toValue(params))(toValue(params2)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['agent-status']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['agent-status']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>>[0]>,
) {
  return [
    'contacts',
    '/contacts/{InstanceId}/{ContactId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContactsInstanceIdContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsInstanceIdContactIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsInstanceIdContactIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactsInstanceIdContactIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>>[0]>,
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
      const { data, error } = await client
        .contacts(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contacts>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['attribute']>[0]>,
) {
  return [
    'instance',
    '/instance/{InstanceId}/attribute/{AttributeType}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getInstanceInstanceIdAttributeAttributeTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['attribute']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdAttributeAttributeTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        .attribute(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['attribute']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdAttributeAttributeTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInstanceInstanceIdAttributeAttributeTypeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          .attribute(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['attribute']>[0]>,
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
      const { data, error } = await client
        .instance(toValue(params))
        .attribute(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['attribute']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>,
) {
  return ['phone-number', '/phone-number/{PhoneNumberId}', toValue(params)] as const
}

export function getPhoneNumberPhoneNumberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumberPhoneNumberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['phone-number'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumberPhoneNumberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPhoneNumberPhoneNumberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['phone-number'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>) {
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
      const { data, error } = await client['phone-number'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>) {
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
      const { data, error } = await client['phone-number'](toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
) {
  return ['queues', '/queues/{InstanceId}/{QueueId}', toValue(params), toValue(params2)] as const
}

export function getQueuesInstanceIdQueueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesInstanceIdQueueIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesInstanceIdQueueIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQueuesInstanceIdQueueIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
) {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoutingProfilesInstanceIdRoutingProfileIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['routing-profiles'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRoutingProfilesInstanceIdRoutingProfileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['routing-profiles'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserHierarchyStructureInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-structure']>[0]>,
) {
  return [
    'user-hierarchy-structure',
    '/user-hierarchy-structure/{InstanceId}',
    toValue(params),
  ] as const
}

export function getUserHierarchyStructureInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-structure']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserHierarchyStructureInstanceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-hierarchy-structure'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-structure']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserHierarchyStructureInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserHierarchyStructureInstanceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-hierarchy-structure'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-structure']>[0]>) {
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
      const { data, error } = await client['user-hierarchy-structure'](toValue(params)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-structure']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vocabulary>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vocabulary>>[0]>,
) {
  return [
    'vocabulary',
    '/vocabulary/{InstanceId}/{VocabularyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVocabularyInstanceIdVocabularyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vocabulary>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vocabulary>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.vocabulary>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVocabularyInstanceIdVocabularyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vocabulary(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vocabulary>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vocabulary>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVocabularyInstanceIdVocabularyIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVocabularyInstanceIdVocabularyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vocabulary(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
        .instance(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
        .instance(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
        .instance(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>) {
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
      const { data, error } = await client['phone-number'](toValue(params))[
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-number']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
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
        .queues(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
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
      const { data, error } = await client['routing-profiles'](toValue(params))(toValue(params2))[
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['security-key']>[0]>,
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
        .instance(toValue(params))
        ['security-key'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.instance>['security-key']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))(toValue(params2))
        .contact.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contact.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contact.attributes>>[0]>,
) {
  return [
    'contact',
    '/contact/attributes/{InstanceId}/{InitialContactId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContactAttributesInstanceIdInitialContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contact.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contact.attributes>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getContactAttributesInstanceIdInitialContactIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contact
        .attributes(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.contact.attributes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.contact.attributes>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactAttributesInstanceIdInitialContactIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContactAttributesInstanceIdInitialContactIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contact
          .attributes(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.metrics.current>[0]>) {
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
      const { data, error } = await client.metrics.current(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.current>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.metrics.userdata>[0]>) {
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
      const { data, error } = await client.metrics.userdata(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.userdata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user.federate>[0]>,
) {
  return ['user', '/user/federate/{InstanceId}', toValue(params)] as const
}

export function getUserFederateInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user.federate>[0]>,
  options?: Parameters<ReturnType<typeof client.user.federate>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserFederateInstanceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.user
        .federate(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.user.federate>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserFederateInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserFederateInstanceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.user
          .federate(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.metrics.historical>[0]>) {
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
      const { data, error } = await client.metrics.historical(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.metrics.historical>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.data.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.metrics.data.post>[0]
            options?: Parameters<typeof client.metrics.data.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution']>[0]>,
) {
  return ['traffic-distribution', '/traffic-distribution/{Id}', toValue(params)] as const
}

export function getTrafficDistributionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTrafficDistributionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['traffic-distribution'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrafficDistributionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTrafficDistributionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['traffic-distribution'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution']>[0]>) {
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
      const { data, error } = await client['traffic-distribution'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['traffic-distribution']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/approved-origins', toValue(params), keyArgs] as const
}

export function getInstanceInstanceIdApprovedOriginsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdApprovedOriginsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['approved-origins'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdApprovedOriginsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdApprovedOriginsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['approved-origins'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstanceInstanceIdBotsLexVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/bots#lexVersion', toValue(params), keyArgs] as const
}

export function getInstanceInstanceIdBotsLexVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdBotsLexVersionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['bots#lexVersion'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdBotsLexVersionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdBotsLexVersionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['bots#lexVersion'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactFlowModulesSummaryInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'contact-flow-modules-summary',
    '/contact-flow-modules-summary/{InstanceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getContactFlowModulesSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactFlowModulesSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contact-flow-modules-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactFlowModulesSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContactFlowModulesSummaryInstanceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contact-flow-modules-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactFlowsSummaryInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'contact-flows-summary',
    '/contact-flows-summary/{InstanceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getContactFlowsSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactFlowsSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contact-flows-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactFlowsSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContactFlowsSummaryInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contact-flows-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['default-vocabulary-summary']>[0]>) {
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
      const { data, error } = await client['default-vocabulary-summary'](toValue(params)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['default-vocabulary-summary']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['default-vocabulary-summary']>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hours-of-operations-summary',
    '/hours-of-operations-summary/{InstanceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getHoursOfOperationsSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHoursOfOperationsSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['hours-of-operations-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['hours-of-operations-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHoursOfOperationsSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getHoursOfOperationsSummaryInstanceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['hours-of-operations-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstanceInstanceIdAttributesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/attributes', toValue(params), keyArgs] as const
}

export function getInstanceInstanceIdAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdAttributesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        .attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdAttributesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdAttributesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          .attributes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstanceInstanceIdStorageConfigsResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options: Parameters<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'instance',
    '/instance/{InstanceId}/storage-configs#resourceType',
    toValue(params),
    keyArgs,
  ] as const
}

export function getInstanceInstanceIdStorageConfigsResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options: Parameters<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getInstanceInstanceIdStorageConfigsResourceTypeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['storage-configs#resourceType'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdStorageConfigsResourceTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInstanceInstanceIdStorageConfigsResourceTypeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['storage-configs#resourceType'].get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstanceInstanceIdLambdaFunctionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/lambda-functions', toValue(params), keyArgs] as const
}

export function getInstanceInstanceIdLambdaFunctionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdLambdaFunctionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['lambda-functions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdLambdaFunctionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdLambdaFunctionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['lambda-functions'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstanceInstanceIdLexBotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/lex-bots', toValue(params), keyArgs] as const
}

export function getInstanceInstanceIdLexBotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdLexBotsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['lex-bots'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdLexBotsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdLexBotsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['lex-bots'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPhoneNumbersSummaryInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-numbers-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'phone-numbers-summary',
    '/phone-numbers-summary/{InstanceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getPhoneNumbersSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-numbers-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPhoneNumbersSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['phone-numbers-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['phone-numbers-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPhoneNumbersSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPhoneNumbersSummaryInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['phone-numbers-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['prompts-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prompts-summary', '/prompts-summary/{InstanceId}', toValue(params), keyArgs] as const
}

export function getPromptsSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['prompts-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getPromptsSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['prompts-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['prompts-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPromptsSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPromptsSummaryInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['prompts-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueuesInstanceIdQueueIdQuickConnectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'queues',
    '/queues/{InstanceId}/{QueueId}/quick-connects',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getQueuesInstanceIdQueueIdQuickConnectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getQueuesInstanceIdQueueIdQuickConnectsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))(toValue(params2))
        ['quick-connects'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesInstanceIdQueueIdQuickConnectsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getQueuesInstanceIdQueueIdQuickConnectsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))(toValue(params2))
          ['quick-connects'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueuesSummaryInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['queues-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues-summary', '/queues-summary/{InstanceId}', toValue(params), keyArgs] as const
}

export function getQueuesSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['queues-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['queues-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['queues-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQueuesSummaryInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['queues-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['routing-profiles'](toValue(params))(
        toValue(params2),
      ).queues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getRoutingProfilesInstanceIdRoutingProfileIdQueuesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['routing-profiles'](toValue(params))(
          toValue(params2),
        ).queues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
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
      const { data, error } = await client['routing-profiles'](toValue(params))(
        toValue(params2),
      ).queues.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'routing-profiles-summary',
    '/routing-profiles-summary/{InstanceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getRoutingProfilesSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoutingProfilesSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['routing-profiles-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoutingProfilesSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRoutingProfilesSummaryInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['routing-profiles-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInstanceInstanceIdSecurityKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/security-keys', toValue(params), keyArgs] as const
}

export function getInstanceInstanceIdSecurityKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getInstanceInstanceIdSecurityKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .instance(toValue(params))
        ['security-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInstanceInstanceIdSecurityKeysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInstanceInstanceIdSecurityKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .instance(toValue(params))
          ['security-keys'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles-permissions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['security-profiles-permissions']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'security-profiles-permissions',
    '/security-profiles-permissions/{InstanceId}/{SecurityProfileId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles-permissions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['security-profiles-permissions']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['security-profiles-permissions'](toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles-permissions']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['security-profiles-permissions']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getSecurityProfilesPermissionsInstanceIdSecurityProfileIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['security-profiles-permissions'](toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSecurityProfilesSummaryInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'security-profiles-summary',
    '/security-profiles-summary/{InstanceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSecurityProfilesSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getSecurityProfilesSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['security-profiles-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['security-profiles-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecurityProfilesSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSecurityProfilesSummaryInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['security-profiles-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTrafficDistributionGroupsQueryOptions(
  options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0],
) {
  return {
    queryKey: getTrafficDistributionGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['traffic-distribution-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrafficDistributionGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTrafficDistributionGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['traffic-distribution-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserHierarchyGroupsSummaryInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'user-hierarchy-groups-summary',
    '/user-hierarchy-groups-summary/{InstanceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUserHierarchyGroupsSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserHierarchyGroupsSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-hierarchy-groups-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserHierarchyGroupsSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUserHierarchyGroupsSummaryInstanceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-hierarchy-groups-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersSummaryInstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['users-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users-summary', '/users-summary/{InstanceId}', toValue(params), keyArgs] as const
}

export function getUsersSummaryInstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['users-summary']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersSummaryInstanceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['users-summary'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['users-summary']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersSummaryInstanceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersSummaryInstanceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['users-summary'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contact.monitor.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contact.monitor.post>[0]
            options?: Parameters<typeof client.contact.monitor.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))(toValue(params2))
        .status.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>) {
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
      const { data, error } = await client.instance(toValue(params)).replicate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.instance>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['vocabulary-summary']>[0]>) {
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
      const { data, error } = await client['vocabulary-summary'](toValue(params)).post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['vocabulary-summary']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contact.chat.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contact.chat.put>[0]
            options?: Parameters<typeof client.contact.chat.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contact.task.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contact.task.put>[0]
            options?: Parameters<typeof client.contact.task.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contact.stop.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contact.stop.post>[0]
            options?: Parameters<typeof client.contact.stop.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.contact.transfer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.contact.transfer.post>[0]
            options?: Parameters<typeof client.contact.transfer.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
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
      const { data, error } = await client['contact-flows'](toValue(params))(
        toValue(params2),
      ).content.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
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
      const { data, error } = await client['contact-flows'](toValue(params))(
        toValue(params2),
      ).metadata.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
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
      const { data, error } = await client['contact-flow-modules'](toValue(params))(
        toValue(params2),
      ).content.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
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
      const { data, error } = await client['contact-flow-modules'](toValue(params))(
        toValue(params2),
      ).metadata.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flow-modules']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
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
      const { data, error } = await client['contact-flows'](toValue(params))(
        toValue(params2),
      ).name.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['contact-flows']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['contact-flows']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.contact.schedule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.contact.schedule.post>[0]
            options?: Parameters<typeof client.contact.schedule.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.contact)['participant-role-config']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.contact)['participant-role-config']>>[0]
  >,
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
      const { data, error } = await client.contact['participant-role-config'](toValue(params))(
        toValue(params2),
      ).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.contact)['participant-role-config']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.contact)['participant-role-config']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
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
        .queues(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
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
        .queues(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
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
      const { data, error } = await client
        .queues(toValue(params))(toValue(params2))
        .name.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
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
        .queues(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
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
      const { data, error } = await client
        .queues(toValue(params))(toValue(params2))
        .status.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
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
      const { data, error } = await client['quick-connects'](toValue(params))(
        toValue(params2),
      ).config.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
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
      const { data, error } = await client['quick-connects'](toValue(params))(
        toValue(params2),
      ).name.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['quick-connects']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['quick-connects']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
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
      const { data, error } = await client['routing-profiles'](toValue(params))(
        toValue(params2),
      ).concurrency.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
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
      const { data, error } = await client['routing-profiles'](toValue(params))(toValue(params2))[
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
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
      const { data, error } = await client['routing-profiles'](toValue(params))(
        toValue(params2),
      ).name.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['routing-profiles']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['routing-profiles']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))(toValue(params2))
        .hierarchy.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0]>,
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
      const { data, error } = await client['user-hierarchy-groups'](toValue(params))(
        toValue(params2),
      ).name.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['user-hierarchy-groups']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
        .users(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>>['identity-info']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>>['identity-info']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
        .users(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
        .users(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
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
        .users(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
