import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPutInstanceInstanceIdApprovedOriginKey() {
  return ['instance', '/instance/{InstanceId}/approved-origin', 'PUT'] as const
}

export function usePutInstanceInstanceIdApprovedOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdApprovedOriginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['approved-origin']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['approved-origin'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInstanceInstanceIdBotKey() {
  return ['instance', '/instance/{InstanceId}/bot', 'PUT'] as const
}

export function usePutInstanceInstanceIdBot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['bot']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['bot']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdBotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['bot']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['bot']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['bot']['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['bot']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params).bot.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInstanceInstanceIdBotKey() {
  return ['instance', '/instance/{InstanceId}/bot', 'POST'] as const
}

export function usePostInstanceInstanceIdBot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['bot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['bot']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstanceInstanceIdBotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['bot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['bot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['bot']['post']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['bot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params).bot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDefaultVocabularyInstanceIdLanguageCodeKey() {
  return ['default-vocabulary', '/default-vocabulary/{InstanceId}/{LanguageCode}', 'PUT'] as const
}

export function usePutDefaultVocabularyInstanceIdLanguageCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['default-vocabulary']>[0],
  params2: Parameters<ReturnType<(typeof client)['default-vocabulary']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDefaultVocabularyInstanceIdLanguageCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['default-vocabulary']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['default-vocabulary'](params)(params2).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInstanceInstanceIdStorageConfigKey() {
  return ['instance', '/instance/{InstanceId}/storage-config', 'PUT'] as const
}

export function usePutInstanceInstanceIdStorageConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['storage-config']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['storage-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdStorageConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['storage-config']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['storage-config']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['storage-config'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInstanceInstanceIdLambdaFunctionKey() {
  return ['instance', '/instance/{InstanceId}/lambda-function', 'PUT'] as const
}

export function usePutInstanceInstanceIdLambdaFunction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-function']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-function']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdLambdaFunctionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-function']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['lambda-function']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['lambda-function'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInstanceInstanceIdLexBotKey() {
  return ['instance', '/instance/{InstanceId}/lex-bot', 'PUT'] as const
}

export function usePutInstanceInstanceIdLexBot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bot']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bot']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdLexBotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bot']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['lex-bot']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params)['lex-bot'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPhoneNumberPhoneNumberIdContactFlowKey() {
  return ['phone-number', '/phone-number/{PhoneNumberId}/contact-flow', 'PUT'] as const
}

export function usePutPhoneNumberPhoneNumberIdContactFlow<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPhoneNumberPhoneNumberIdContactFlowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['phone-number']>['contact-flow']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['phone-number']>['contact-flow']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'](params)['contact-flow'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesInstanceIdQueueIdAssociateQuickConnectsKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/associate-quick-connects', 'POST'] as const
}

export function usePostQueuesInstanceIdQueueIdAssociateQuickConnects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesInstanceIdQueueIdAssociateQuickConnectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['associate-quick-connects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .queues(params)(params2)
          ['associate-quick-connects'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/associate-queues',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutingProfilesInstanceIdRoutingProfileIdAssociateQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['associate-queues']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['routing-profiles'](params)(params2)[
          'associate-queues'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutInstanceInstanceIdSecurityKeyKey() {
  return ['instance', '/instance/{InstanceId}/security-key', 'PUT'] as const
}

export function usePutInstanceInstanceIdSecurityKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-key']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['security-key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdSecurityKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['security-key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['security-key']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['security-key'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumberClaimKey() {
  return ['phone-number', '/phone-number/claim', 'POST'] as const
}

export function usePostPhoneNumberClaim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['claim']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number']['claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['phone-number']['claim']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['claim']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumberClaimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number']['claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['phone-number']['claim']['post']>[0]
        options?: Parameters<(typeof client)['phone-number']['claim']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['phone-number']['claim']['post']>[0]
            options?: Parameters<(typeof client)['phone-number']['claim']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'].claim.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAgentStatusInstanceIdKey(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent-status', '/agent-status/{InstanceId}', params, keyArgs] as const
}

export function useGetAgentStatusInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentStatusInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['agent-status'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentStatusInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['agent-status']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentStatusInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['agent-status'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAgentStatusInstanceIdKey() {
  return ['agent-status', '/agent-status/{InstanceId}', 'PUT'] as const
}

export function usePutAgentStatusInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAgentStatusInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['agent-status']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['agent-status']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['agent-status'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutContactFlowsInstanceIdKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}', 'PUT'] as const
}

export function usePutContactFlowsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flows']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactFlowsInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flows']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['contact-flows']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flows'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutContactFlowModulesInstanceIdKey() {
  return ['contact-flow-modules', '/contact-flow-modules/{InstanceId}', 'PUT'] as const
}

export function usePutContactFlowModulesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactFlowModulesInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['contact-flow-modules']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flow-modules'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutHoursOfOperationsInstanceIdKey() {
  return ['hours-of-operations', '/hours-of-operations/{InstanceId}', 'PUT'] as const
}

export function usePutHoursOfOperationsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutHoursOfOperationsInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['hours-of-operations']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['hours-of-operations'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceKey(options?: Parameters<typeof client.instance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance', keyArgs] as const
}

export function useGetInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.instance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.instance.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInstanceKey() {
  return ['instance', '/instance', 'PUT'] as const
}

export function usePutInstance<
  TError = Exclude<Awaited<ReturnType<typeof client.instance.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.instance.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.instance.put>[0]
      options?: Parameters<typeof client.instance.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.instance.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.instance.put>[0]
        options?: Parameters<typeof client.instance.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.instance.put>[0]
            options?: Parameters<typeof client.instance.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceInstanceIdIntegrationAssociationsKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/integration-associations', params, keyArgs] as const
}

export function useGetInstanceInstanceIdIntegrationAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdIntegrationAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdIntegrationAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['integration-associations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdIntegrationAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInstanceInstanceIdIntegrationAssociationsKey() {
  return ['instance', '/instance/{InstanceId}/integration-associations', 'PUT'] as const
}

export function usePutInstanceInstanceIdIntegrationAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['integration-associations']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.instance>['integration-associations']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdIntegrationAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['integration-associations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['integration-associations']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.instance>['integration-associations']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.instance>['integration-associations']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.instance>['integration-associations']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactCreateParticipantKey() {
  return ['contact', '/contact/create-participant', 'POST'] as const
}

export function usePostContactCreateParticipant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['create-participant']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['create-participant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['create-participant']['post']>[0]
      options?: Parameters<(typeof client.contact)['create-participant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactCreateParticipantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['create-participant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['create-participant']['post']>[0]
        options?: Parameters<(typeof client.contact)['create-participant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['create-participant']['post']>[0]
            options?: Parameters<(typeof client.contact)['create-participant']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['create-participant'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutQueuesInstanceIdKey() {
  return ['queues', '/queues/{InstanceId}', 'PUT'] as const
}

export function usePutQueuesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.queues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.queues>['put']>[0]
        options?: Parameters<ReturnType<typeof client.queues>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQueuesInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.queues>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.queues>['put']>[0]
        options?: Parameters<ReturnType<typeof client.queues>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.queues>['put']>[0]
            options?: Parameters<ReturnType<typeof client.queues>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.queues(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuickConnectsInstanceIdKey(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quick-connects', '/quick-connects/{InstanceId}', params, keyArgs] as const
}

export function useGetQuickConnectsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectsInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['quick-connects'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuickConnectsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['quick-connects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectsInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['quick-connects'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutQuickConnectsInstanceIdKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}', 'PUT'] as const
}

export function usePutQuickConnectsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutQuickConnectsInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['quick-connects']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['quick-connects']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['quick-connects'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRoutingProfilesInstanceIdKey() {
  return ['routing-profiles', '/routing-profiles/{InstanceId}', 'PUT'] as const
}

export function usePutRoutingProfilesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRoutingProfilesInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['routing-profiles']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['routing-profiles'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRulesInstanceIdKey(
  params: Parameters<typeof client.rules>[0],
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules/{InstanceId}', params, keyArgs] as const
}

export function useGetRulesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRulesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRulesInstanceIdKey() {
  return ['rules', '/rules/{InstanceId}', 'POST'] as const
}

export function usePostRulesInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules>['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRulesInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules>['post']>[0]
        options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rules>['post']>[0]
            options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSecurityProfilesInstanceIdKey() {
  return ['security-profiles', '/security-profiles/{InstanceId}', 'PUT'] as const
}

export function usePutSecurityProfilesInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSecurityProfilesInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['security-profiles']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceInstanceIdTaskTemplateKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/task/template', params, keyArgs] as const
}

export function useGetInstanceInstanceIdTaskTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdTaskTemplateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).task.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdTaskTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['task']['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdTaskTemplateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).task.template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInstanceInstanceIdTaskTemplateKey() {
  return ['instance', '/instance/{InstanceId}/task/template', 'PUT'] as const
}

export function usePutInstanceInstanceIdTaskTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutInstanceInstanceIdTaskTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['task']['template']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['task']['template']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          .task.template.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTrafficDistributionGroupKey() {
  return ['traffic-distribution-group', '/traffic-distribution-group', 'PUT'] as const
}

export function usePutTrafficDistributionGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-group']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-distribution-group']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['traffic-distribution-group']['put']>[0]
      options?: Parameters<(typeof client)['traffic-distribution-group']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTrafficDistributionGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-distribution-group']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['traffic-distribution-group']['put']>[0]
        options?: Parameters<(typeof client)['traffic-distribution-group']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['traffic-distribution-group']['put']>[0]
            options?: Parameters<(typeof client)['traffic-distribution-group']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['traffic-distribution-group'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesKey(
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

export function useGetInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'](params2)
          ['use-cases'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'](params2)
          ['use-cases'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesKey() {
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'](params2)
          ['use-cases'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersInstanceIdKey() {
  return ['users', '/users/{InstanceId}', 'PUT'] as const
}

export function usePutUsersInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUserHierarchyGroupsInstanceIdKey() {
  return ['user-hierarchy-groups', '/user-hierarchy-groups/{InstanceId}', 'PUT'] as const
}

export function usePutUserHierarchyGroupsInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserHierarchyGroupsInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['user-hierarchy-groups'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVocabularyInstanceIdKey() {
  return ['vocabulary', '/vocabulary/{InstanceId}', 'POST'] as const
}

export function usePostVocabularyInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vocabulary>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vocabulary>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vocabulary>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vocabulary>['post']>[0]
        options?: Parameters<ReturnType<typeof client.vocabulary>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVocabularyInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.vocabulary>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.vocabulary>['post']>[0]
        options?: Parameters<ReturnType<typeof client.vocabulary>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.vocabulary>['post']>[0]
            options?: Parameters<ReturnType<typeof client.vocabulary>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.vocabulary(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactFlowsInstanceIdContactFlowIdKey(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
) {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}', params, params2] as const
}

export function useGetContactFlowsInstanceIdContactFlowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowsInstanceIdContactFlowIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['contact-flows'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactFlowsInstanceIdContactFlowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowsInstanceIdContactFlowIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['contact-flows'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteContactFlowsInstanceIdContactFlowIdKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}', 'DELETE'] as const
}

export function useDeleteContactFlowsInstanceIdContactFlowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactFlowsInstanceIdContactFlowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flows']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flows'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactFlowModulesInstanceIdContactFlowModuleIdKey(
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

export function useGetContactFlowModulesInstanceIdContactFlowModuleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowModulesInstanceIdContactFlowModuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['contact-flow-modules'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactFlowModulesInstanceIdContactFlowModuleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowModulesInstanceIdContactFlowModuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['contact-flow-modules'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteContactFlowModulesInstanceIdContactFlowModuleIdKey() {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
    'DELETE',
  ] as const
}

export function useDeleteContactFlowModulesInstanceIdContactFlowModuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteContactFlowModulesInstanceIdContactFlowModuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flow-modules'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHoursOfOperationsInstanceIdHoursOfOperationIdKey(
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

export function useGetHoursOfOperationsInstanceIdHoursOfOperationId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoursOfOperationsInstanceIdHoursOfOperationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['hours-of-operations'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHoursOfOperationsInstanceIdHoursOfOperationId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoursOfOperationsInstanceIdHoursOfOperationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['hours-of-operations'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHoursOfOperationsInstanceIdHoursOfOperationIdKey() {
  return [
    'hours-of-operations',
    '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    'POST',
  ] as const
}

export function usePostHoursOfOperationsInstanceIdHoursOfOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHoursOfOperationsInstanceIdHoursOfOperationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['hours-of-operations'](params)(params2).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteHoursOfOperationsInstanceIdHoursOfOperationIdKey() {
  return [
    'hours-of-operations',
    '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
    'DELETE',
  ] as const
}

export function useDeleteHoursOfOperationsInstanceIdHoursOfOperationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations']>[0],
  params2: Parameters<ReturnType<(typeof client)['hours-of-operations']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHoursOfOperationsInstanceIdHoursOfOperationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['hours-of-operations']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['hours-of-operations'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceInstanceIdKey(params: Parameters<typeof client.instance>[0]) {
  return ['instance', '/instance/{InstanceId}', params] as const
}

export function useGetInstanceInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdKey() {
  return ['instance', '/instance/{InstanceId}', 'DELETE'] as const
}

export function useDeleteInstanceInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.instance>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdKey() {
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['integration-associations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQuickConnectsInstanceIdQuickConnectIdKey(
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

export function useGetQuickConnectsInstanceIdQuickConnectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectsInstanceIdQuickConnectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['quick-connects'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQuickConnectsInstanceIdQuickConnectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQuickConnectsInstanceIdQuickConnectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['quick-connects'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteQuickConnectsInstanceIdQuickConnectIdKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}/{QuickConnectId}', 'DELETE'] as const
}

export function useDeleteQuickConnectsInstanceIdQuickConnectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteQuickConnectsInstanceIdQuickConnectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['quick-connects'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRulesInstanceIdRuleIdKey(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
) {
  return ['rules', '/rules/{InstanceId}/{RuleId}', params, params2] as const
}

export function useGetRulesInstanceIdRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesInstanceIdRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRulesInstanceIdRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesInstanceIdRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRulesInstanceIdRuleIdKey() {
  return ['rules', '/rules/{InstanceId}/{RuleId}', 'PUT'] as const
}

export function usePutRulesInstanceIdRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRulesInstanceIdRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRulesInstanceIdRuleIdKey() {
  return ['rules', '/rules/{InstanceId}/{RuleId}', 'DELETE'] as const
}

export function useDeleteRulesInstanceIdRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules>[0],
  params2: Parameters<ReturnType<typeof client.rules>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRulesInstanceIdRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.rules>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.rules>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules(params)(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecurityProfilesInstanceIdSecurityProfileIdKey(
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

export function useGetSecurityProfilesInstanceIdSecurityProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesInstanceIdSecurityProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['security-profiles'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityProfilesInstanceIdSecurityProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesInstanceIdSecurityProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['security-profiles'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecurityProfilesInstanceIdSecurityProfileIdKey() {
  return [
    'security-profiles',
    '/security-profiles/{InstanceId}/{SecurityProfileId}',
    'POST',
  ] as const
}

export function usePostSecurityProfilesInstanceIdSecurityProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecurityProfilesInstanceIdSecurityProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-profiles']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params)(params2).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSecurityProfilesInstanceIdSecurityProfileIdKey() {
  return [
    'security-profiles',
    '/security-profiles/{InstanceId}/{SecurityProfileId}',
    'DELETE',
  ] as const
}

export function useDeleteSecurityProfilesInstanceIdSecurityProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['security-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecurityProfilesInstanceIdSecurityProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['security-profiles']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['security-profiles'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceInstanceIdTaskTemplateTaskTemplateIdKey(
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

export function useGetInstanceInstanceIdTaskTemplateTaskTemplateId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdTaskTemplateTaskTemplateIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          .task.template(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdTaskTemplateTaskTemplateId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdTaskTemplateTaskTemplateIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          .task.template(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstanceInstanceIdTaskTemplateTaskTemplateIdKey() {
  return ['instance', '/instance/{InstanceId}/task/template/{TaskTemplateId}', 'POST'] as const
}

export function usePostInstanceInstanceIdTaskTemplateTaskTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstanceInstanceIdTaskTemplateTaskTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['task']['template']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          .task.template(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdTaskTemplateTaskTemplateIdKey() {
  return ['instance', '/instance/{InstanceId}/task/template/{TaskTemplateId}', 'DELETE'] as const
}

export function useDeleteInstanceInstanceIdTaskTemplateTaskTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['task']['template']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceInstanceIdTaskTemplateTaskTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['task']['template']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          .task.template(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrafficDistributionGroupTrafficDistributionGroupIdKey(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
) {
  return [
    'traffic-distribution-group',
    '/traffic-distribution-group/{TrafficDistributionGroupId}',
    params,
  ] as const
}

export function useGetTrafficDistributionGroupTrafficDistributionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficDistributionGroupTrafficDistributionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['traffic-distribution-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficDistributionGroupTrafficDistributionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficDistributionGroupTrafficDistributionGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['traffic-distribution-group'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTrafficDistributionGroupTrafficDistributionGroupIdKey() {
  return [
    'traffic-distribution-group',
    '/traffic-distribution-group/{TrafficDistributionGroupId}',
    'DELETE',
  ] as const
}

export function useDeleteTrafficDistributionGroupTrafficDistributionGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution-group']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTrafficDistributionGroupTrafficDistributionGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['traffic-distribution-group']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['traffic-distribution-group']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['traffic-distribution-group']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['traffic-distribution-group'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdKey() {
  return [
    'instance',
    '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases/{UseCaseId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['integration-associations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.instance>['integration-associations']>['use-cases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['integration-associations'](params2)
          ['use-cases'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersInstanceIdUserIdKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
) {
  return ['users', '/users/{InstanceId}/{UserId}', params, params2] as const
}

export function useGetUsersInstanceIdUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersInstanceIdUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersInstanceIdUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersInstanceIdUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersInstanceIdUserIdKey() {
  return ['users', '/users/{InstanceId}/{UserId}', 'DELETE'] as const
}

export function useDeleteUsersInstanceIdUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersInstanceIdUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params)(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserHierarchyGroupsInstanceIdHierarchyGroupIdKey(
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

export function useGetUserHierarchyGroupsInstanceIdHierarchyGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserHierarchyGroupsInstanceIdHierarchyGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['user-hierarchy-groups'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserHierarchyGroupsInstanceIdHierarchyGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserHierarchyGroupsInstanceIdHierarchyGroupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['user-hierarchy-groups'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserHierarchyGroupsInstanceIdHierarchyGroupIdKey() {
  return [
    'user-hierarchy-groups',
    '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
    'DELETE',
  ] as const
}

export function useDeleteUserHierarchyGroupsInstanceIdHierarchyGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserHierarchyGroupsInstanceIdHierarchyGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['user-hierarchy-groups'](params)(params2).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVocabularyRemoveInstanceIdVocabularyIdKey() {
  return ['vocabulary-remove', '/vocabulary-remove/{InstanceId}/{VocabularyId}', 'POST'] as const
}

export function usePostVocabularyRemoveInstanceIdVocabularyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['vocabulary-remove']>[0],
  params2: Parameters<ReturnType<(typeof client)['vocabulary-remove']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVocabularyRemoveInstanceIdVocabularyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['vocabulary-remove']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['vocabulary-remove'](params)(params2).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAgentStatusInstanceIdAgentStatusIdKey(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
) {
  return ['agent-status', '/agent-status/{InstanceId}/{AgentStatusId}', params, params2] as const
}

export function useGetAgentStatusInstanceIdAgentStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentStatusInstanceIdAgentStatusIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['agent-status'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentStatusInstanceIdAgentStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentStatusInstanceIdAgentStatusIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['agent-status'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAgentStatusInstanceIdAgentStatusIdKey() {
  return ['agent-status', '/agent-status/{InstanceId}/{AgentStatusId}', 'POST'] as const
}

export function usePostAgentStatusInstanceIdAgentStatusId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['agent-status']>[0],
  params2: Parameters<ReturnType<(typeof client)['agent-status']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAgentStatusInstanceIdAgentStatusIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['agent-status']>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['agent-status'](params)(params2).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactsInstanceIdContactIdKey(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
) {
  return ['contacts', '/contacts/{InstanceId}/{ContactId}', params, params2] as const
}

export function useGetContactsInstanceIdContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsInstanceIdContactIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactsInstanceIdContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactsInstanceIdContactIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contacts(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactsInstanceIdContactIdKey() {
  return ['contacts', '/contacts/{InstanceId}/{ContactId}', 'POST'] as const
}

export function usePostContactsInstanceIdContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  params2: Parameters<ReturnType<typeof client.contacts>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactsInstanceIdContactIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contacts>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.contacts>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contacts(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceInstanceIdAttributeAttributeTypeKey(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
) {
  return ['instance', '/instance/{InstanceId}/attribute/{AttributeType}', params, params2] as const
}

export function useGetInstanceInstanceIdAttributeAttributeType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdAttributeAttributeTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).attribute(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdAttributeAttributeType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdAttributeAttributeTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).attribute(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstanceInstanceIdAttributeAttributeTypeKey() {
  return ['instance', '/instance/{InstanceId}/attribute/{AttributeType}', 'POST'] as const
}

export function usePostInstanceInstanceIdAttributeAttributeType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['attribute']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstanceInstanceIdAttributeAttributeTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.instance>['attribute']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['attribute']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          .attribute(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPhoneNumberPhoneNumberIdKey(
  params: Parameters<(typeof client)['phone-number']>[0],
) {
  return ['phone-number', '/phone-number/{PhoneNumberId}', params] as const
}

export function useGetPhoneNumberPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumberPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-number']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumberPhoneNumberIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-number'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPhoneNumberPhoneNumberIdKey() {
  return ['phone-number', '/phone-number/{PhoneNumberId}', 'PUT'] as const
}

export function usePutPhoneNumberPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPhoneNumberPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['phone-number']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneNumberPhoneNumberIdKey() {
  return ['phone-number', '/phone-number/{PhoneNumberId}', 'DELETE'] as const
}

export function useDeletePhoneNumberPhoneNumberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneNumberPhoneNumberIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-number']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['phone-number']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetQueuesInstanceIdQueueIdKey(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
) {
  return ['queues', '/queues/{InstanceId}/{QueueId}', params, params2] as const
}

export function useGetQueuesInstanceIdQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesInstanceIdQueueIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQueuesInstanceIdQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesInstanceIdQueueIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.queues(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoutingProfilesInstanceIdRoutingProfileIdKey(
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

export function useGetRoutingProfilesInstanceIdRoutingProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingProfilesInstanceIdRoutingProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['routing-profiles'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoutingProfilesInstanceIdRoutingProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingProfilesInstanceIdRoutingProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['routing-profiles'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserHierarchyStructureInstanceIdKey(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
) {
  return ['user-hierarchy-structure', '/user-hierarchy-structure/{InstanceId}', params] as const
}

export function useGetUserHierarchyStructureInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserHierarchyStructureInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user-hierarchy-structure'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserHierarchyStructureInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserHierarchyStructureInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user-hierarchy-structure'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserHierarchyStructureInstanceIdKey() {
  return ['user-hierarchy-structure', '/user-hierarchy-structure/{InstanceId}', 'POST'] as const
}

export function usePostUserHierarchyStructureInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-structure']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserHierarchyStructureInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['user-hierarchy-structure']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['user-hierarchy-structure'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVocabularyInstanceIdVocabularyIdKey(
  params: Parameters<typeof client.vocabulary>[0],
  params2: Parameters<ReturnType<typeof client.vocabulary>>[0],
) {
  return ['vocabulary', '/vocabulary/{InstanceId}/{VocabularyId}', params, params2] as const
}

export function useGetVocabularyInstanceIdVocabularyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vocabulary>[0],
  params2: Parameters<ReturnType<typeof client.vocabulary>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.vocabulary>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVocabularyInstanceIdVocabularyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vocabulary(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVocabularyInstanceIdVocabularyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vocabulary>[0],
  params2: Parameters<ReturnType<typeof client.vocabulary>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.vocabulary>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVocabularyInstanceIdVocabularyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.vocabulary>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.vocabulary(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdApprovedOriginOriginKey() {
  return ['instance', '/instance/{InstanceId}/approved-origin#origin', 'DELETE'] as const
}

export function useDeleteInstanceInstanceIdApprovedOriginOrigin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.instance>['approved-origin#origin']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceInstanceIdApprovedOriginOriginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.instance>['approved-origin#origin']['delete']>[0]
        options: Parameters<
          ReturnType<typeof client.instance>['approved-origin#origin']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.instance>['approved-origin#origin']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.instance>['approved-origin#origin']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['approved-origin#origin'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdLambdaFunctionFunctionArnKey() {
  return ['instance', '/instance/{InstanceId}/lambda-function#functionArn', 'DELETE'] as const
}

export function useDeleteInstanceInstanceIdLambdaFunctionFunctionArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceInstanceIdLambdaFunctionFunctionArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.instance>['lambda-function#functionArn']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['lambda-function#functionArn'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdLexBotBotNameLexRegionKey() {
  return ['instance', '/instance/{InstanceId}/lex-bot#botName&lexRegion', 'DELETE'] as const
}

export function useDeleteInstanceInstanceIdLexBotBotNameLexRegion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceInstanceIdLexBotBotNameLexRegionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.instance>['lex-bot#botName&lexRegion']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['lex-bot#botName&lexRegion'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePhoneNumberPhoneNumberIdContactFlowInstanceIdKey() {
  return [
    'phone-number',
    '/phone-number/{PhoneNumberId}/contact-flow#instanceId',
    'DELETE',
  ] as const
}

export function useDeletePhoneNumberPhoneNumberIdContactFlowInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-number']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePhoneNumberPhoneNumberIdContactFlowInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['phone-number']>['contact-flow#instanceId']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'](params)[
          'contact-flow#instanceId'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesInstanceIdQueueIdDisassociateQuickConnectsKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/disassociate-quick-connects', 'POST'] as const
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
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesInstanceIdQueueIdDisassociateQuickConnectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['disassociate-quick-connects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .queues(params)(params2)
          ['disassociate-quick-connects'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/disassociate-queues',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['disassociate-queues']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['routing-profiles'](params)(params2)[
          'disassociate-queues'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteInstanceInstanceIdSecurityKeyAssociationIdKey() {
  return ['instance', '/instance/{InstanceId}/security-key/{AssociationId}', 'DELETE'] as const
}

export function useDeleteInstanceInstanceIdSecurityKeyAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  params2: Parameters<ReturnType<typeof client.instance>['security-key']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteInstanceInstanceIdSecurityKeyAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.instance>['security-key']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .instance(params)
          ['security-key'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInstanceIdUserIdContactKey() {
  return ['users', '/users/{InstanceId}/{UserId}/contact', 'POST'] as const
}

export function usePostUsersInstanceIdUserIdContact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['contact']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['contact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInstanceIdUserIdContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['contact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>>['contact']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)(params2)
          .contact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetContactAttributesInstanceIdInitialContactIdKey(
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

export function useGetContactAttributesInstanceIdInitialContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contact.attributes>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactAttributesInstanceIdInitialContactIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contact.attributes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactAttributesInstanceIdInitialContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contact.attributes>[0],
  params2: Parameters<ReturnType<typeof client.contact.attributes>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactAttributesInstanceIdInitialContactIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.contact.attributes>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.contact.attributes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetricsCurrentInstanceIdKey() {
  return ['metrics', '/metrics/current/{InstanceId}', 'POST'] as const
}

export function usePostMetricsCurrentInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.current>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.current>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.current>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metrics.current>['post']>[0]
        options?: Parameters<ReturnType<typeof client.metrics.current>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetricsCurrentInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.current>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metrics.current>['post']>[0]
        options?: Parameters<ReturnType<typeof client.metrics.current>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.metrics.current>['post']>[0]
            options?: Parameters<ReturnType<typeof client.metrics.current>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metrics.current(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetricsUserdataInstanceIdKey() {
  return ['metrics', '/metrics/userdata/{InstanceId}', 'POST'] as const
}

export function usePostMetricsUserdataInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.userdata>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.userdata>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.userdata>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[0]
        options?: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetricsUserdataInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.userdata>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[0]
        options?: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[0]
            options?: Parameters<ReturnType<typeof client.metrics.userdata>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metrics.userdata(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserFederateInstanceIdKey(
  params: Parameters<typeof client.user.federate>[0],
) {
  return ['user', '/user/federate/{InstanceId}', params] as const
}

export function useGetUserFederateInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.federate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.federate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFederateInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.federate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFederateInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.federate>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.federate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFederateInstanceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.federate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.federate(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetricsHistoricalInstanceIdKey() {
  return ['metrics', '/metrics/historical/{InstanceId}', 'POST'] as const
}

export function usePostMetricsHistoricalInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.historical>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metrics.historical>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.historical>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metrics.historical>['post']>[0]
        options?: Parameters<ReturnType<typeof client.metrics.historical>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetricsHistoricalInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metrics.historical>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metrics.historical>['post']>[0]
        options?: Parameters<ReturnType<typeof client.metrics.historical>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.metrics.historical>['post']>[0]
            options?: Parameters<ReturnType<typeof client.metrics.historical>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metrics.historical(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetricsDataKey() {
  return ['metrics', '/metrics/data', 'POST'] as const
}

export function usePostMetricsData<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.data.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.data.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metrics.data.post>[0]
      options?: Parameters<typeof client.metrics.data.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetricsDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metrics.data.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metrics.data.post>[0]
        options?: Parameters<typeof client.metrics.data.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metrics.data.post>[0]
            options?: Parameters<typeof client.metrics.data.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metrics.data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrafficDistributionIdKey(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
) {
  return ['traffic-distribution', '/traffic-distribution/{Id}', params] as const
}

export function useGetTrafficDistributionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficDistributionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-distribution'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficDistributionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficDistributionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-distribution'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTrafficDistributionIdKey() {
  return ['traffic-distribution', '/traffic-distribution/{Id}', 'PUT'] as const
}

export function usePutTrafficDistributionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['traffic-distribution']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTrafficDistributionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['traffic-distribution']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['traffic-distribution']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['traffic-distribution'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstanceInstanceIdApprovedOriginsKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/approved-origins', params, keyArgs] as const
}

export function useGetInstanceInstanceIdApprovedOrigins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdApprovedOriginsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['approved-origins'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdApprovedOrigins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['approved-origins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdApprovedOriginsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['approved-origins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['approved-origins'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceInstanceIdBotsLexVersionKey(
  params: Parameters<typeof client.instance>[0],
  options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/bots#lexVersion', params, keyArgs] as const
}

export function useGetInstanceInstanceIdBotsLexVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdBotsLexVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['bots#lexVersion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdBotsLexVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.instance>['bots#lexVersion']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdBotsLexVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['bots#lexVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['bots#lexVersion'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactFlowModulesSummaryInstanceIdKey(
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

export function useGetContactFlowModulesSummaryInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowModulesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['contact-flow-modules-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactFlowModulesSummaryInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowModulesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flow-modules-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['contact-flow-modules-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContactFlowsSummaryInstanceIdKey(
  params: Parameters<(typeof client)['contact-flows-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contact-flows-summary', '/contact-flows-summary/{InstanceId}', params, keyArgs] as const
}

export function useGetContactFlowsSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['contact-flows-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContactFlowsSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['contact-flows-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContactFlowsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['contact-flows-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['contact-flows-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDefaultVocabularySummaryInstanceIdKey() {
  return ['default-vocabulary-summary', '/default-vocabulary-summary/{InstanceId}', 'POST'] as const
}

export function usePostDefaultVocabularySummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['default-vocabulary-summary']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDefaultVocabularySummaryInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['default-vocabulary-summary']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['default-vocabulary-summary']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['default-vocabulary-summary'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHoursOfOperationsSummaryInstanceIdKey(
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

export function useGetHoursOfOperationsSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoursOfOperationsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['hours-of-operations-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHoursOfOperationsSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hours-of-operations-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHoursOfOperationsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['hours-of-operations-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['hours-of-operations-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceInstanceIdAttributesKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/attributes', params, keyArgs] as const
}

export function useGetInstanceInstanceIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['attributes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdAttributesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['attributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params).attributes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceInstanceIdStorageConfigsResourceTypeKey(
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

export function useGetInstanceInstanceIdStorageConfigsResourceType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.instance>['storage-configs#resourceType']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdStorageConfigsResourceTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          ['storage-configs#resourceType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdStorageConfigsResourceType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.instance>['storage-configs#resourceType']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdStorageConfigsResourceTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.instance>['storage-configs#resourceType']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .instance(params)
          ['storage-configs#resourceType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceInstanceIdLambdaFunctionsKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/lambda-functions', params, keyArgs] as const
}

export function useGetInstanceInstanceIdLambdaFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdLambdaFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['lambda-functions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdLambdaFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['lambda-functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdLambdaFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lambda-functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['lambda-functions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceInstanceIdLexBotsKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/lex-bots', params, keyArgs] as const
}

export function useGetInstanceInstanceIdLexBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdLexBotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['lex-bots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdLexBots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['lex-bots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdLexBotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['lex-bots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['lex-bots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPhoneNumbersSummaryInstanceIdKey(
  params: Parameters<(typeof client)['phone-numbers-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['phone-numbers-summary', '/phone-numbers-summary/{InstanceId}', params, keyArgs] as const
}

export function useGetPhoneNumbersSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-numbers-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPhoneNumbersSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['phone-numbers-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['phone-numbers-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPhoneNumbersSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['phone-numbers-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['phone-numbers-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPhoneNumberListKey() {
  return ['phone-number', '/phone-number/list', 'POST'] as const
}

export function usePostPhoneNumberList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['list']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number']['list']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['phone-number']['list']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['list']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumberListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number']['list']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['phone-number']['list']['post']>[0]
        options?: Parameters<(typeof client)['phone-number']['list']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['phone-number']['list']['post']>[0]
            options?: Parameters<(typeof client)['phone-number']['list']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number'].list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPromptsSummaryInstanceIdKey(
  params: Parameters<(typeof client)['prompts-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prompts-summary', '/prompts-summary/{InstanceId}', params, keyArgs] as const
}

export function useGetPromptsSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['prompts-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromptsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['prompts-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPromptsSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['prompts-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['prompts-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPromptsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['prompts-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['prompts-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQueuesInstanceIdQueueIdQuickConnectsKey(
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

export function useGetQueuesInstanceIdQueueIdQuickConnects<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesInstanceIdQueueIdQuickConnectsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .queues(params)(params2)
          ['quick-connects'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQueuesInstanceIdQueueIdQuickConnects<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesInstanceIdQueueIdQuickConnectsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['quick-connects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .queues(params)(params2)
          ['quick-connects'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetQueuesSummaryInstanceIdKey(
  params: Parameters<(typeof client)['queues-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues-summary', '/queues-summary/{InstanceId}', params, keyArgs] as const
}

export function useGetQueuesSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['queues-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['queues-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetQueuesSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['queues-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['queues-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetQueuesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['queues-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['queues-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRoutingProfilesInstanceIdRoutingProfileIdQueuesKey(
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

export function useGetRoutingProfilesInstanceIdRoutingProfileIdQueues<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingProfilesInstanceIdRoutingProfileIdQueuesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['routing-profiles'](params)(params2).queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoutingProfilesInstanceIdRoutingProfileIdQueues<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingProfilesInstanceIdRoutingProfileIdQueuesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['routing-profiles'](params)(params2).queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdQueuesKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
    'POST',
  ] as const
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdQueues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutingProfilesInstanceIdRoutingProfileIdQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['queues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['routing-profiles'](params)(params2).queues.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoutingProfilesSummaryInstanceIdKey(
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

export function useGetRoutingProfilesSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingProfilesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['routing-profiles-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoutingProfilesSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['routing-profiles-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingProfilesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['routing-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['routing-profiles-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInstanceInstanceIdSecurityKeysKey(
  params: Parameters<typeof client.instance>[0],
  options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['instance', '/instance/{InstanceId}/security-keys', params, keyArgs] as const
}

export function useGetInstanceInstanceIdSecurityKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdSecurityKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['security-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstanceInstanceIdSecurityKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.instance>['security-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstanceInstanceIdSecurityKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['security-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.instance(params)['security-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSecurityProfilesPermissionsInstanceIdSecurityProfileIdKey(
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

export function useGetSecurityProfilesPermissionsInstanceIdSecurityProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesPermissionsInstanceIdSecurityProfileIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['security-profiles-permissions'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityProfilesPermissionsInstanceIdSecurityProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesPermissionsInstanceIdSecurityProfileIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['security-profiles-permissions']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['security-profiles-permissions'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSecurityProfilesSummaryInstanceIdKey(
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

export function useGetSecurityProfilesSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecurityProfilesSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['security-profiles-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['security-profiles-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecurityProfilesSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['security-profiles-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['security-profiles-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrafficDistributionGroupsKey(
  options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traffic-distribution-groups', '/traffic-distribution-groups', keyArgs] as const
}

export function useGetTrafficDistributionGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficDistributionGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-distribution-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficDistributionGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['traffic-distribution-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficDistributionGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['traffic-distribution-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['traffic-distribution-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserHierarchyGroupsSummaryInstanceIdKey(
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

export function useGetUserHierarchyGroupsSummaryInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserHierarchyGroupsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['user-hierarchy-groups-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserHierarchyGroupsSummaryInstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserHierarchyGroupsSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['user-hierarchy-groups-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersSummaryInstanceIdKey(
  params: Parameters<(typeof client)['users-summary']>[0],
  options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users-summary', '/users-summary/{InstanceId}', params, keyArgs] as const
}

export function useGetUsersSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['users-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersSummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['users-summary']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['users-summary']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersSummaryInstanceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['users-summary']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users-summary'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostContactMonitorKey() {
  return ['contact', '/contact/monitor', 'POST'] as const
}

export function usePostContactMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.monitor.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.monitor.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.monitor.post>[0]
      options?: Parameters<typeof client.contact.monitor.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactMonitorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.monitor.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.monitor.post>[0]
        options?: Parameters<typeof client.contact.monitor.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.monitor.post>[0]
            options?: Parameters<typeof client.contact.monitor.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.monitor.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUsersInstanceIdUserIdStatusKey() {
  return ['users', '/users/{InstanceId}/{UserId}/status', 'PUT'] as const
}

export function usePutUsersInstanceIdUserIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersInstanceIdUserIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInstanceInstanceIdReplicateKey() {
  return ['instance', '/instance/{InstanceId}/replicate', 'POST'] as const
}

export function usePostInstanceInstanceIdReplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.instance>['replicate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.instance>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['replicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstanceInstanceIdReplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.instance>['replicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.instance>['replicate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.instance(params).replicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactResumeRecordingKey() {
  return ['contact', '/contact/resume-recording', 'POST'] as const
}

export function usePostContactResumeRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['resume-recording']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['resume-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['resume-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['resume-recording']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactResumeRecordingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['resume-recording']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['resume-recording']['post']>[0]
        options?: Parameters<(typeof client.contact)['resume-recording']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['resume-recording']['post']>[0]
            options?: Parameters<(typeof client.contact)['resume-recording']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['resume-recording'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneNumberSearchAvailableKey() {
  return ['phone-number', '/phone-number/search-available', 'POST'] as const
}

export function usePostPhoneNumberSearchAvailable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['phone-number']['search-available']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['phone-number']['search-available']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['phone-number']['search-available']['post']>[0]
      options?: Parameters<(typeof client)['phone-number']['search-available']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneNumberSearchAvailableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['phone-number']['search-available']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['phone-number']['search-available']['post']>[0]
        options?: Parameters<(typeof client)['phone-number']['search-available']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['phone-number']['search-available']['post']>[0]
            options?: Parameters<(typeof client)['phone-number']['search-available']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['phone-number']['search-available'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchQueuesKey() {
  return ['search-queues', '/search-queues', 'POST'] as const
}

export function usePostSearchQueues<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-queues']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['search-queues']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['search-queues']['post']>[0]
      options?: Parameters<(typeof client)['search-queues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['search-queues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['search-queues']['post']>[0]
        options?: Parameters<(typeof client)['search-queues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['search-queues']['post']>[0]
            options?: Parameters<(typeof client)['search-queues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['search-queues'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchRoutingProfilesKey() {
  return ['search-routing-profiles', '/search-routing-profiles', 'POST'] as const
}

export function usePostSearchRoutingProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search-routing-profiles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['search-routing-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['search-routing-profiles']['post']>[0]
      options?: Parameters<(typeof client)['search-routing-profiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchRoutingProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['search-routing-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['search-routing-profiles']['post']>[0]
        options?: Parameters<(typeof client)['search-routing-profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['search-routing-profiles']['post']>[0]
            options?: Parameters<(typeof client)['search-routing-profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['search-routing-profiles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchSecurityProfilesKey() {
  return ['search-security-profiles', '/search-security-profiles', 'POST'] as const
}

export function usePostSearchSecurityProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['search-security-profiles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['search-security-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['search-security-profiles']['post']>[0]
      options?: Parameters<(typeof client)['search-security-profiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchSecurityProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['search-security-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['search-security-profiles']['post']>[0]
        options?: Parameters<(typeof client)['search-security-profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['search-security-profiles']['post']>[0]
            options?: Parameters<(typeof client)['search-security-profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['search-security-profiles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchUsersKey() {
  return ['search-users', '/search-users', 'POST'] as const
}

export function usePostSearchUsers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search-users']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['search-users']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['search-users']['post']>[0]
      options?: Parameters<(typeof client)['search-users']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['search-users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['search-users']['post']>[0]
        options?: Parameters<(typeof client)['search-users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['search-users']['post']>[0]
            options?: Parameters<(typeof client)['search-users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['search-users'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVocabularySummaryInstanceIdKey() {
  return ['vocabulary-summary', '/vocabulary-summary/{InstanceId}', 'POST'] as const
}

export function usePostVocabularySummaryInstanceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vocabulary-summary']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['vocabulary-summary']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vocabulary-summary']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVocabularySummaryInstanceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vocabulary-summary']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['vocabulary-summary']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vocabulary-summary'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutContactChatKey() {
  return ['contact', '/contact/chat', 'PUT'] as const
}

export function usePutContactChat<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.chat.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.chat.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.chat.put>[0]
      options?: Parameters<typeof client.contact.chat.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.chat.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.chat.put>[0]
        options?: Parameters<typeof client.contact.chat.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.chat.put>[0]
            options?: Parameters<typeof client.contact.chat.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.chat.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactStartRecordingKey() {
  return ['contact', '/contact/start-recording', 'POST'] as const
}

export function usePostContactStartRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['start-recording']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['start-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['start-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['start-recording']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactStartRecordingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['start-recording']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['start-recording']['post']>[0]
        options?: Parameters<(typeof client.contact)['start-recording']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['start-recording']['post']>[0]
            options?: Parameters<(typeof client.contact)['start-recording']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['start-recording'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactStartStreamingKey() {
  return ['contact', '/contact/start-streaming', 'POST'] as const
}

export function usePostContactStartStreaming<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['start-streaming']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['start-streaming']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['start-streaming']['post']>[0]
      options?: Parameters<(typeof client.contact)['start-streaming']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactStartStreamingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['start-streaming']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['start-streaming']['post']>[0]
        options?: Parameters<(typeof client.contact)['start-streaming']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['start-streaming']['post']>[0]
            options?: Parameters<(typeof client.contact)['start-streaming']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['start-streaming'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutContactOutboundVoiceKey() {
  return ['contact', '/contact/outbound-voice', 'PUT'] as const
}

export function usePutContactOutboundVoice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['outbound-voice']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['outbound-voice']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['outbound-voice']['put']>[0]
      options?: Parameters<(typeof client.contact)['outbound-voice']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactOutboundVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['outbound-voice']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['outbound-voice']['put']>[0]
        options?: Parameters<(typeof client.contact)['outbound-voice']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['outbound-voice']['put']>[0]
            options?: Parameters<(typeof client.contact)['outbound-voice']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['outbound-voice'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutContactTaskKey() {
  return ['contact', '/contact/task', 'PUT'] as const
}

export function usePutContactTask<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.task.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.task.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.task.put>[0]
      options?: Parameters<typeof client.contact.task.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.task.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.task.put>[0]
        options?: Parameters<typeof client.contact.task.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.task.put>[0]
            options?: Parameters<typeof client.contact.task.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.task.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactStopKey() {
  return ['contact', '/contact/stop', 'POST'] as const
}

export function usePostContactStop<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.stop.post>[0]
      options?: Parameters<typeof client.contact.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.stop.post>[0]
        options?: Parameters<typeof client.contact.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.stop.post>[0]
            options?: Parameters<typeof client.contact.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactStopRecordingKey() {
  return ['contact', '/contact/stop-recording', 'POST'] as const
}

export function usePostContactStopRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['stop-recording']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['stop-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['stop-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['stop-recording']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactStopRecordingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['stop-recording']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['stop-recording']['post']>[0]
        options?: Parameters<(typeof client.contact)['stop-recording']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['stop-recording']['post']>[0]
            options?: Parameters<(typeof client.contact)['stop-recording']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['stop-recording'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactStopStreamingKey() {
  return ['contact', '/contact/stop-streaming', 'POST'] as const
}

export function usePostContactStopStreaming<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['stop-streaming']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['stop-streaming']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['stop-streaming']['post']>[0]
      options?: Parameters<(typeof client.contact)['stop-streaming']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactStopStreamingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['stop-streaming']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['stop-streaming']['post']>[0]
        options?: Parameters<(typeof client.contact)['stop-streaming']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['stop-streaming']['post']>[0]
            options?: Parameters<(typeof client.contact)['stop-streaming']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['stop-streaming'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactSuspendRecordingKey() {
  return ['contact', '/contact/suspend-recording', 'POST'] as const
}

export function usePostContactSuspendRecording<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.contact)['suspend-recording']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.contact)['suspend-recording']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.contact)['suspend-recording']['post']>[0]
      options?: Parameters<(typeof client.contact)['suspend-recording']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactSuspendRecordingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.contact)['suspend-recording']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.contact)['suspend-recording']['post']>[0]
        options?: Parameters<(typeof client.contact)['suspend-recording']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.contact)['suspend-recording']['post']>[0]
            options?: Parameters<(typeof client.contact)['suspend-recording']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['suspend-recording'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactTransferKey() {
  return ['contact', '/contact/transfer', 'POST'] as const
}

export function usePostContactTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.transfer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.transfer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.transfer.post>[0]
      options?: Parameters<typeof client.contact.transfer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.transfer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.transfer.post>[0]
        options?: Parameters<typeof client.contact.transfer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.transfer.post>[0]
            options?: Parameters<typeof client.contact.transfer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactAttributesKey() {
  return ['contact', '/contact/attributes', 'POST'] as const
}

export function usePostContactAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.attributes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.attributes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.attributes.post>[0]
      options?: Parameters<typeof client.contact.attributes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.attributes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.attributes.post>[0]
        options?: Parameters<typeof client.contact.attributes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.attributes.post>[0]
            options?: Parameters<typeof client.contact.attributes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.attributes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactFlowsInstanceIdContactFlowIdContentKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}/content', 'POST'] as const
}

export function usePostContactFlowsInstanceIdContactFlowIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactFlowsInstanceIdContactFlowIdContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flows']>>['content']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flows'](params)(params2).content.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactFlowsInstanceIdContactFlowIdMetadataKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}/metadata', 'POST'] as const
}

export function usePostContactFlowsInstanceIdContactFlowIdMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactFlowsInstanceIdContactFlowIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flows']>>['metadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flows'](params)(params2).metadata.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactFlowModulesInstanceIdContactFlowModuleIdContentKey() {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/content',
    'POST',
  ] as const
}

export function usePostContactFlowModulesInstanceIdContactFlowModuleIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactFlowModulesInstanceIdContactFlowModuleIdContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['content']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flow-modules'](params)(params2).content.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactFlowModulesInstanceIdContactFlowModuleIdMetadataKey() {
  return [
    'contact-flow-modules',
    '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/metadata',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['contact-flow-modules']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flow-modules']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactFlowModulesInstanceIdContactFlowModuleIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flow-modules']>>['metadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flow-modules'](params)(params2).metadata.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactFlowsInstanceIdContactFlowIdNameKey() {
  return ['contact-flows', '/contact-flows/{InstanceId}/{ContactFlowId}/name', 'POST'] as const
}

export function usePostContactFlowsInstanceIdContactFlowIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['contact-flows']>[0],
  params2: Parameters<ReturnType<(typeof client)['contact-flows']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactFlowsInstanceIdContactFlowIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['contact-flows']>>['name']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['contact-flows'](params)(params2).name.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactScheduleKey() {
  return ['contact', '/contact/schedule', 'POST'] as const
}

export function usePostContactSchedule<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.schedule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.schedule.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.schedule.post>[0]
      options?: Parameters<typeof client.contact.schedule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.schedule.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.schedule.post>[0]
        options?: Parameters<typeof client.contact.schedule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.schedule.post>[0]
            options?: Parameters<typeof client.contact.schedule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.schedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutContactParticipantRoleConfigInstanceIdContactIdKey() {
  return ['contact', '/contact/participant-role-config/{InstanceId}/{ContactId}', 'PUT'] as const
}

export function usePutContactParticipantRoleConfigInstanceIdContactId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.contact)['participant-role-config']>[0],
  params2: Parameters<ReturnType<(typeof client.contact)['participant-role-config']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutContactParticipantRoleConfigInstanceIdContactIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.contact)['participant-role-config']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.contact['participant-role-config'](params)(
          params2,
        ).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesInstanceIdQueueIdHoursOfOperationKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/hours-of-operation', 'POST'] as const
}

export function usePostQueuesInstanceIdQueueIdHoursOfOperation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesInstanceIdQueueIdHoursOfOperationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['hours-of-operation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .queues(params)(params2)
          ['hours-of-operation'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesInstanceIdQueueIdMaxContactsKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/max-contacts', 'POST'] as const
}

export function usePostQueuesInstanceIdQueueIdMaxContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesInstanceIdQueueIdMaxContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['max-contacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .queues(params)(params2)
          ['max-contacts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesInstanceIdQueueIdNameKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/name', 'POST'] as const
}

export function usePostQueuesInstanceIdQueueIdName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['name']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['name']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesInstanceIdQueueIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['name']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['name']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .queues(params)(params2)
          .name.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesInstanceIdQueueIdOutboundCallerConfigKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/outbound-caller-config', 'POST'] as const
}

export function usePostQueuesInstanceIdQueueIdOutboundCallerConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesInstanceIdQueueIdOutboundCallerConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queues>>['outbound-caller-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .queues(params)(params2)
          ['outbound-caller-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueuesInstanceIdQueueIdStatusKey() {
  return ['queues', '/queues/{InstanceId}/{QueueId}/status', 'POST'] as const
}

export function usePostQueuesInstanceIdQueueIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['status']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueuesInstanceIdQueueIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>>['status']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.queues>>['status']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .queues(params)(params2)
          .status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuickConnectsInstanceIdQuickConnectIdConfigKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}/{QuickConnectId}/config', 'POST'] as const
}

export function usePostQuickConnectsInstanceIdQuickConnectIdConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuickConnectsInstanceIdQuickConnectIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['quick-connects'](params)(params2).config.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQuickConnectsInstanceIdQuickConnectIdNameKey() {
  return ['quick-connects', '/quick-connects/{InstanceId}/{QuickConnectId}/name', 'POST'] as const
}

export function usePostQuickConnectsInstanceIdQuickConnectIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['quick-connects']>[0],
  params2: Parameters<ReturnType<(typeof client)['quick-connects']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQuickConnectsInstanceIdQuickConnectIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['quick-connects']>>['name']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['quick-connects'](params)(params2).name.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdConcurrencyKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/concurrency',
    'POST',
  ] as const
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdConcurrency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutingProfilesInstanceIdRoutingProfileIdConcurrencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['concurrency']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['routing-profiles'](params)(params2).concurrency.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/default-outbound-queue',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['routing-profiles'](params)(params2)[
          'default-outbound-queue'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutingProfilesInstanceIdRoutingProfileIdNameKey() {
  return [
    'routing-profiles',
    '/routing-profiles/{InstanceId}/{RoutingProfileId}/name',
    'POST',
  ] as const
}

export function usePostRoutingProfilesInstanceIdRoutingProfileIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['routing-profiles']>[0],
  params2: Parameters<ReturnType<(typeof client)['routing-profiles']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutingProfilesInstanceIdRoutingProfileIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['routing-profiles']>>['name']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['routing-profiles'](params)(params2).name.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInstanceIdUserIdHierarchyKey() {
  return ['users', '/users/{InstanceId}/{UserId}/hierarchy', 'POST'] as const
}

export function usePostUsersInstanceIdUserIdHierarchy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInstanceIdUserIdHierarchyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>>['hierarchy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)(params2)
          .hierarchy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserHierarchyGroupsInstanceIdHierarchyGroupIdNameKey() {
  return [
    'user-hierarchy-groups',
    '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}/name',
    'POST',
  ] as const
}

export function usePostUserHierarchyGroupsInstanceIdHierarchyGroupIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['user-hierarchy-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['user-hierarchy-groups']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserHierarchyGroupsInstanceIdHierarchyGroupIdNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['user-hierarchy-groups']>>['name']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['user-hierarchy-groups'](params)(params2).name.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInstanceIdUserIdIdentityInfoKey() {
  return ['users', '/users/{InstanceId}/{UserId}/identity-info', 'POST'] as const
}

export function usePostUsersInstanceIdUserIdIdentityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>>['identity-info']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInstanceIdUserIdIdentityInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['identity-info']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>>['identity-info']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>>['identity-info']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>>['identity-info']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)(params2)
          ['identity-info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInstanceIdUserIdPhoneConfigKey() {
  return ['users', '/users/{InstanceId}/{UserId}/phone-config', 'POST'] as const
}

export function usePostUsersInstanceIdUserIdPhoneConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInstanceIdUserIdPhoneConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>>['phone-config']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>>['phone-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)(params2)
          ['phone-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInstanceIdUserIdRoutingProfileKey() {
  return ['users', '/users/{InstanceId}/{UserId}/routing-profile', 'POST'] as const
}

export function usePostUsersInstanceIdUserIdRoutingProfile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInstanceIdUserIdRoutingProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>>['routing-profile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)(params2)
          ['routing-profile'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersInstanceIdUserIdSecurityProfilesKey() {
  return ['users', '/users/{InstanceId}/{UserId}/security-profiles', 'POST'] as const
}

export function usePostUsersInstanceIdUserIdSecurityProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInstanceIdUserIdSecurityProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>>['security-profiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)(params2)
          ['security-profiles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
