import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBackendKey() {
  return ['backend'] as const
}

export function getS3BucketsKey() {
  return ['s3Buckets'] as const
}

export function getPostBackendAppIdEnvironmentsBackendEnvironmentNameCloneKey() {
  return [
    'backend',
    '/backend/{appId}/environments/{backendEnvironmentName}/clone',
    'POST',
  ] as const
}

export function usePostBackendAppIdEnvironmentsBackendEnvironmentNameClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['environments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdEnvironmentsBackendEnvironmentNameCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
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
              ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .environments(params2)
          .clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendKey() {
  return ['backend', '/backend', 'POST'] as const
}

export function usePostBackend<
  TError = Exclude<Awaited<ReturnType<typeof client.backend.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.backend.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.backend.post>[0]
      options?: Parameters<typeof client.backend.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.backend.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.backend.post>[0]
        options?: Parameters<typeof client.backend.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.backend.post>[0]
            options?: Parameters<typeof client.backend.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdApiKey() {
  return ['backend', '/backend/{appId}/api', 'POST'] as const
}

export function usePostBackendAppIdApi<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['api']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['api']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['api']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['api']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['api']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['api']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['api']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backend>['api']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['api']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend(params).api.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdAuthKey() {
  return ['backend', '/backend/{appId}/auth', 'POST'] as const
}

export function usePostBackendAppIdAuth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['auth']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['auth']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['auth']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['auth']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['auth']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['auth']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['auth']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backend>['auth']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['auth']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend(params).auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdConfigKey() {
  return ['backend', '/backend/{appId}/config', 'POST'] as const
}

export function usePostBackendAppIdConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['config']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backend>['config']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['config']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend(params).config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdStorageKey() {
  return ['backend', '/backend/{appId}/storage', 'POST'] as const
}

export function usePostBackendAppIdStorage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['storage']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['storage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['storage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['storage']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['storage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['storage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['storage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backend>['storage']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['storage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend(params).storage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdChallengeKey() {
  return ['backend', '/backend/{appId}/challenge', 'POST'] as const
}

export function usePostBackendAppIdChallenge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['challenge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['challenge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdChallengeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['challenge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend(params).challenge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdEnvironmentsBackendEnvironmentNameRemoveKey() {
  return [
    'backend',
    '/backend/{appId}/environments/{backendEnvironmentName}/remove',
    'POST',
  ] as const
}

export function usePostBackendAppIdEnvironmentsBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['environments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdEnvironmentsBackendEnvironmentNameRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .environments(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdApiBackendEnvironmentNameRemoveKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}/remove', 'POST'] as const
}

export function usePostBackendAppIdApiBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdApiBackendEnvironmentNameRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .api(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdAuthBackendEnvironmentNameRemoveKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}/remove', 'POST'] as const
}

export function usePostBackendAppIdAuthBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['auth']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdAuthBackendEnvironmentNameRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .auth(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdStorageBackendEnvironmentNameRemoveKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}/remove', 'POST'] as const
}

export function usePostBackendAppIdStorageBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['storage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdStorageBackendEnvironmentNameRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .storage(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdChallengeSessionIdRemoveKey() {
  return ['backend', '/backend/{appId}/challenge/{sessionId}/remove', 'POST'] as const
}

export function usePostBackendAppIdChallengeSessionIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['challenge']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdChallengeSessionIdRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .challenge(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdApiBackendEnvironmentNameGenerateModelsKey() {
  return [
    'backend',
    '/backend/{appId}/api/{backendEnvironmentName}/generateModels',
    'POST',
  ] as const
}

export function usePostBackendAppIdApiBackendEnvironmentNameGenerateModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdApiBackendEnvironmentNameGenerateModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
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
              ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .api(params2)
          .generateModels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdDetailsKey() {
  return ['backend', '/backend/{appId}/details', 'POST'] as const
}

export function usePostBackendAppIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['details']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['details']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['details']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['details']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['details']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['details']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['details']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backend>['details']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['details']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend(params).details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdApiBackendEnvironmentNameDetailsKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}/details', 'POST'] as const
}

export function usePostBackendAppIdApiBackendEnvironmentNameDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdApiBackendEnvironmentNameDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']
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
              ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .api(params2)
          .details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdApiBackendEnvironmentNameGetModelsKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}/getModels', 'POST'] as const
}

export function usePostBackendAppIdApiBackendEnvironmentNameGetModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdApiBackendEnvironmentNameGetModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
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
              ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .api(params2)
          .getModels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdAuthBackendEnvironmentNameDetailsKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}/details', 'POST'] as const
}

export function usePostBackendAppIdAuthBackendEnvironmentNameDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['auth']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdAuthBackendEnvironmentNameDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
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
              ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .auth(params2)
          .details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackendAppIdJobBackendEnvironmentNameJobIdKey(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['job']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0],
) {
  return [
    'backend',
    '/backend/{appId}/job/{backendEnvironmentName}/{jobId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetBackendAppIdJobBackendEnvironmentNameJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['job']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackendAppIdJobBackendEnvironmentNameJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .backend(params)
          .job(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackendAppIdJobBackendEnvironmentNameJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['job']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackendAppIdJobBackendEnvironmentNameJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .backend(params)
          .job(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBackendAppIdJobBackendEnvironmentNameJobIdKey() {
  return ['backend', '/backend/{appId}/job/{backendEnvironmentName}/{jobId}', 'POST'] as const
}

export function usePostBackendAppIdJobBackendEnvironmentNameJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['job']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdJobBackendEnvironmentNameJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .job(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdStorageBackendEnvironmentNameDetailsKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}/details', 'POST'] as const
}

export function usePostBackendAppIdStorageBackendEnvironmentNameDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['storage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdStorageBackendEnvironmentNameDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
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
              ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .storage(params2)
          .details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBackendAppIdChallengeSessionIdKey(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['challenge']>[0],
) {
  return ['backend', '/backend/{appId}/challenge/{sessionId}', params, params2] as const
}

export function useGetBackendAppIdChallengeSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['challenge']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackendAppIdChallengeSessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backend(params).challenge(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBackendAppIdChallengeSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['challenge']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBackendAppIdChallengeSessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.backend(params).challenge(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBackendAppIdAuthBackendEnvironmentNameImportKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}/import', 'POST'] as const
}

export function usePostBackendAppIdAuthBackendEnvironmentNameImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['auth']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdAuthBackendEnvironmentNameImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']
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
              ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .auth(params2)
          .import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdStorageBackendEnvironmentNameImportKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}/import', 'POST'] as const
}

export function usePostBackendAppIdStorageBackendEnvironmentNameImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['storage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdStorageBackendEnvironmentNameImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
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
              ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .storage(params2)
          .import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdJobBackendEnvironmentNameKey() {
  return ['backend', '/backend/{appId}/job/{backendEnvironmentName}', 'POST'] as const
}

export function usePostBackendAppIdJobBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['job']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdJobBackendEnvironmentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .job(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostS3BucketsKey() {
  return ['s3Buckets', '/s3Buckets', 'POST'] as const
}

export function usePostS3Buckets<
  TError = Exclude<Awaited<ReturnType<typeof client.s3Buckets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.s3Buckets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.s3Buckets.post>[0]
      options?: Parameters<typeof client.s3Buckets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostS3BucketsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.s3Buckets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.s3Buckets.post>[0]
        options?: Parameters<typeof client.s3Buckets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.s3Buckets.post>[0]
            options?: Parameters<typeof client.s3Buckets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.s3Buckets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdRemoveKey() {
  return ['backend', '/backend/{appId}/remove', 'POST'] as const
}

export function usePostBackendAppIdRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['remove']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['remove']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backend>['remove']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.backend(params).remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdConfigRemoveKey() {
  return ['backend', '/backend/{appId}/config/remove', 'POST'] as const
}

export function usePostBackendAppIdConfigRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['remove']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['config']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdConfigRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['config']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .config.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdApiBackendEnvironmentNameKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}', 'POST'] as const
}

export function usePostBackendAppIdApiBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['api']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdApiBackendEnvironmentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .api(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdAuthBackendEnvironmentNameKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}', 'POST'] as const
}

export function usePostBackendAppIdAuthBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['auth']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdAuthBackendEnvironmentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .auth(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdConfigUpdateKey() {
  return ['backend', '/backend/{appId}/config/update', 'POST'] as const
}

export function usePostBackendAppIdConfigUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['update']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['config']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdConfigUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.backend>['config']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[0]
        options?: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .config.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackendAppIdStorageBackendEnvironmentNameKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}', 'POST'] as const
}

export function usePostBackendAppIdStorageBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backend>[0],
  params2: Parameters<ReturnType<typeof client.backend>['storage']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackendAppIdStorageBackendEnvironmentNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .backend(params)
          .storage(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
