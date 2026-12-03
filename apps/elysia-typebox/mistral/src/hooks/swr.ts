import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2PromptsKey(options?: Parameters<typeof client.v2.prompts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/prompts', keyArgs] as const
}

export function useGetV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.prompts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PromptsKey() {
  return ['v2', '/v2/prompts', 'POST'] as const
}

export function usePostV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.prompts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.prompts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.prompts.post>[0]
      options?: Parameters<typeof client.v2.prompts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PromptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.prompts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.prompts.post>[0]
        options?: Parameters<typeof client.v2.prompts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.prompts.post>[0]
            options?: Parameters<typeof client.v2.prompts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.prompts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PromptsPromptIdKey(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v2.prompts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/prompts/{prompt_id}', params, keyArgs] as const
}

export function useGetV2PromptsPromptId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.prompts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsPromptIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PromptsPromptId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.prompts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsPromptIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2PromptsPromptIdKey() {
  return ['v2', '/v2/prompts/{prompt_id}', 'DELETE'] as const
}

export function useDeleteV2PromptsPromptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2PromptsPromptIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.prompts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.prompts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2PromptsPromptIdKey() {
  return ['v2', '/v2/prompts/{prompt_id}', 'PATCH'] as const
}

export function usePatchV2PromptsPromptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2PromptsPromptIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.prompts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.prompts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PromptsPromptIdVersionsKey(
  params: Parameters<typeof client.v2.prompts>[0],
) {
  return ['v2', '/v2/prompts/{prompt_id}/versions', params] as const
}

export function useGetV2PromptsPromptIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsPromptIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PromptsPromptIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsPromptIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2PromptsPromptIdVersionsKey() {
  return ['v2', '/v2/prompts/{prompt_id}/versions', 'POST'] as const
}

export function usePostV2PromptsPromptIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2PromptsPromptIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.prompts>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.prompts>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.prompts(params).versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2PromptsPromptIdVersionsVersionKey(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/prompts/{prompt_id}/versions/{version}', params, params2, keyArgs] as const
}

export function useGetV2PromptsPromptIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsPromptIdVersionsVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2PromptsPromptIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2PromptsPromptIdVersionsVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.prompts(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2PromptsPromptIdVersionsVersionKey() {
  return ['v2', '/v2/prompts/{prompt_id}/versions/{version}', 'PATCH'] as const
}

export function usePatchV2PromptsPromptIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v2.prompts>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2PromptsPromptIdVersionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.prompts>['versions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .prompts(params)
          .versions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SkillsKey(options?: Parameters<typeof client.v2.skills.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/skills', keyArgs] as const
}

export function useGetV2Skills<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.skills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Skills<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.skills.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.skills.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SkillsKey() {
  return ['v2', '/v2/skills', 'POST'] as const
}

export function usePostV2Skills<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.skills.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.skills.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.skills.post>[0]
      options?: Parameters<typeof client.v2.skills.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SkillsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.skills.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.skills.post>[0]
        options?: Parameters<typeof client.v2.skills.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.skills.post>[0]
            options?: Parameters<typeof client.v2.skills.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.skills.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SkillsSkillIdKey(
  params: Parameters<typeof client.v2.skills>[0],
  options?: Parameters<ReturnType<typeof client.v2.skills>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/skills/{skill_id}', params, keyArgs] as const
}

export function useGetV2SkillsSkillId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.skills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsSkillIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SkillsSkillId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.skills>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsSkillIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2SkillsSkillIdKey() {
  return ['v2', '/v2/skills/{skill_id}', 'DELETE'] as const
}

export function useDeleteV2SkillsSkillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2SkillsSkillIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.skills>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.skills(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2SkillsSkillIdKey() {
  return ['v2', '/v2/skills/{skill_id}', 'PATCH'] as const
}

export function usePatchV2SkillsSkillId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.skills>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.skills>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2SkillsSkillIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.skills>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2.skills>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.skills>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.skills>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.skills(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SkillsSkillIdVersionsKey(params: Parameters<typeof client.v2.skills>[0]) {
  return ['v2', '/v2/skills/{skill_id}/versions', params] as const
}

export function useGetV2SkillsSkillIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsSkillIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SkillsSkillIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsSkillIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SkillsSkillIdVersionsKey() {
  return ['v2', '/v2/skills/{skill_id}/versions', 'POST'] as const
}

export function usePostV2SkillsSkillIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SkillsSkillIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.skills>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.skills>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.skills(params).versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SkillsSkillIdVersionsVersionKey(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/skills/{skill_id}/versions/{version}', params, params2, keyArgs] as const
}

export function useGetV2SkillsSkillIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsSkillIdVersionsVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SkillsSkillIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SkillsSkillIdVersionsVersionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.skills(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2SkillsSkillIdVersionsVersionKey() {
  return ['v2', '/v2/skills/{skill_id}/versions/{version}', 'PATCH'] as const
}

export function usePatchV2SkillsSkillIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.skills>[0],
  params2: Parameters<ReturnType<typeof client.v2.skills>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2SkillsSkillIdVersionsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']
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
              ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.skills>['versions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .skills(params)
          .versions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AudioSpeechKey() {
  return ['v1', '/v1/audio/speech', 'POST'] as const
}

export function usePostV1AudioSpeech<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.speech.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.speech.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.audio.speech.post>[0]
      options?: Parameters<typeof client.v1.audio.speech.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AudioSpeechKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.audio.speech.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.audio.speech.post>[0]
        options?: Parameters<typeof client.v1.audio.speech.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.audio.speech.post>[0]
            options?: Parameters<typeof client.v1.audio.speech.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.speech.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ModelsKey(options?: Parameters<typeof client.v1.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/models', keyArgs] as const
}

export function useGetV1Models<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Models<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ModelsModelIdKey(params: Parameters<typeof client.v1.models>[0]) {
  return ['v1', '/v1/models/{model_id}', params] as const
}

export function useGetV1ModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ModelsModelIdKey() {
  return ['v1', '/v1/models/{model_id}', 'DELETE'] as const
}

export function useDeleteV1ModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.models>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.models>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.models>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.models>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.models(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ResponsesKey() {
  return ['v1', '/v1/responses', 'POST'] as const
}

export function usePostV1Responses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.responses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.responses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.responses.post>[0]
      options?: Parameters<typeof client.v1.responses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ResponsesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.responses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.responses.post>[0]
        options?: Parameters<typeof client.v1.responses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.responses.post>[0]
            options?: Parameters<typeof client.v1.responses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.responses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ResponsesInputTokensKey() {
  return ['v1', '/v1/responses/input_tokens', 'POST'] as const
}

export function usePostV1ResponsesInputTokens<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.responses.input_tokens.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.responses.input_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.responses.input_tokens.post>[0]
      options?: Parameters<typeof client.v1.responses.input_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ResponsesInputTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.responses.input_tokens.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.responses.input_tokens.post>[0]
        options?: Parameters<typeof client.v1.responses.input_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.responses.input_tokens.post>[0]
            options?: Parameters<typeof client.v1.responses.input_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.responses.input_tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ClientSessionsKey() {
  return ['v1', '/v1/client/sessions', 'POST'] as const
}

export function usePostV1ClientSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.client.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.client.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.client.sessions.post>[0]
      options?: Parameters<typeof client.v1.client.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClientSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.client.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.client.sessions.post>[0]
        options?: Parameters<typeof client.v1.client.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.client.sessions.post>[0]
            options?: Parameters<typeof client.v1.client.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.client.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ServiceAccountsKey(
  options: Parameters<(typeof client.v1)['service-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/service-accounts', keyArgs] as const
}

export function useGetV1ServiceAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['service-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['service-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ServiceAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['service-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['service-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['service-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ServiceAccountsKey() {
  return ['v1', '/v1/service-accounts', 'POST'] as const
}

export function usePostV1ServiceAccounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['service-accounts']['post']>[0]
      options?: Parameters<(typeof client.v1)['service-accounts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ServiceAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['service-accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['service-accounts']['post']>[0]
        options?: Parameters<(typeof client.v1)['service-accounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['service-accounts']['post']>[0]
            options?: Parameters<(typeof client.v1)['service-accounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['service-accounts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ServiceAccountsAssignableRolesKey(
  options: Parameters<(typeof client.v1)['service-accounts']['assignable-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/service-accounts/assignable-roles', keyArgs] as const
}

export function useGetV1ServiceAccountsAssignableRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['service-accounts']['assignable-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsAssignableRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['service-accounts']['assignable-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ServiceAccountsAssignableRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['service-accounts']['assignable-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsAssignableRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['service-accounts']['assignable-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['service-accounts']['assignable-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ServiceAccountsServiceAccountIdKey(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
) {
  return ['v1', '/v1/service-accounts/{service_account_id}', params] as const
}

export function useGetV1ServiceAccountsServiceAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsServiceAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['service-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ServiceAccountsServiceAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsServiceAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['service-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ServiceAccountsServiceAccountIdKey() {
  return ['v1', '/v1/service-accounts/{service_account_id}', 'DELETE'] as const
}

export function useDeleteV1ServiceAccountsServiceAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ServiceAccountsServiceAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['service-accounts'](params).delete(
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

export function getPatchV1ServiceAccountsServiceAccountIdKey() {
  return ['v1', '/v1/service-accounts/{service_account_id}', 'PATCH'] as const
}

export function usePatchV1ServiceAccountsServiceAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ServiceAccountsServiceAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['service-accounts'](params).patch(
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

export function getGetV1ServiceAccountsServiceAccountIdRolesKey(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
) {
  return ['v1', '/v1/service-accounts/{service_account_id}/roles', params] as const
}

export function useGetV1ServiceAccountsServiceAccountIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsServiceAccountIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['service-accounts'](params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ServiceAccountsServiceAccountIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServiceAccountsServiceAccountIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['service-accounts'](params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ServiceAccountsServiceAccountIdRolesKey() {
  return ['v1', '/v1/service-accounts/{service_account_id}/roles', 'PUT'] as const
}

export function usePutV1ServiceAccountsServiceAccountIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['service-accounts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ServiceAccountsServiceAccountIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['service-accounts']>['roles']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['service-accounts'](params).roles.put(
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

export function getGetV1ConversationsKey(
  options?: Parameters<typeof client.v1.conversations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/conversations', keyArgs] as const
}

export function useGetV1Conversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Conversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.conversations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConversationsKey() {
  return ['v1', '/v1/conversations', 'POST'] as const
}

export function usePostV1Conversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.conversations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.conversations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.conversations.post>[0]
      options?: Parameters<typeof client.v1.conversations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConversationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.conversations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.conversations.post>[0]
        options?: Parameters<typeof client.v1.conversations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.conversations.post>[0]
            options?: Parameters<typeof client.v1.conversations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.conversations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConversationsConversationIdKey(
  params: Parameters<typeof client.v1.conversations>[0],
) {
  return ['v1', '/v1/conversations/{conversation_id}', params] as const
}

export function useGetV1ConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.conversations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsConversationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.conversations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsConversationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConversationsConversationIdKey() {
  return ['v1', '/v1/conversations/{conversation_id}', 'POST'] as const
}

export function usePostV1ConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.conversations>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.conversations>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConversationsConversationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.conversations>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.conversations>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.conversations>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.conversations>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.conversations(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConversationsConversationIdKey() {
  return ['v1', '/v1/conversations/{conversation_id}', 'DELETE'] as const
}

export function useDeleteV1ConversationsConversationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConversationsConversationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.conversations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.conversations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConversationsConversationIdHistoryKey(
  params: Parameters<typeof client.v1.conversations>[0],
) {
  return ['v1', '/v1/conversations/{conversation_id}/history', params] as const
}

export function useGetV1ConversationsConversationIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.conversations>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsConversationIdHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConversationsConversationIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.conversations>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsConversationIdHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConversationsConversationIdMessagesKey(
  params: Parameters<typeof client.v1.conversations>[0],
) {
  return ['v1', '/v1/conversations/{conversation_id}/messages', params] as const
}

export function useGetV1ConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.conversations>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsConversationIdMessagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConversationsConversationIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.conversations>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConversationsConversationIdMessagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.conversations(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConversationsConversationIdRestartKey() {
  return ['v1', '/v1/conversations/{conversation_id}/restart', 'POST'] as const
}

export function usePostV1ConversationsConversationIdRestart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConversationsConversationIdRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.conversations>['restart']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .conversations(params)
          .restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentsKey(options?: Parameters<typeof client.v1.agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents', keyArgs] as const
}

export function useGetV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AgentsKey() {
  return ['v1', '/v1/agents', 'POST'] as const
}

export function usePostV1Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.agents.post>[0]
      options?: Parameters<typeof client.v1.agents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.agents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.agents.post>[0]
        options?: Parameters<typeof client.v1.agents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.agents.post>[0]
            options?: Parameters<typeof client.v1.agents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentsPagesKey(options?: Parameters<typeof client.v1.agents.pages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/pages', keyArgs] as const
}

export function useGetV1AgentsPages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.pages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agents.pages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsPages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.pages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agents.pages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsPagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.agents.pages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AgentsAgentIdKey(
  params: Parameters<typeof client.v1.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/{agent_id}', params, keyArgs] as const
}

export function useGetV1AgentsAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsAgentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AgentsAgentIdKey() {
  return ['v1', '/v1/agents/{agent_id}', 'DELETE'] as const
}

export function useDeleteV1AgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AgentsAgentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AgentsAgentIdKey() {
  return ['v1', '/v1/agents/{agent_id}', 'PATCH'] as const
}

export function usePatchV1AgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AgentsAgentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agents>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.agents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agents>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AgentsAgentIdVersionKey() {
  return ['v1', '/v1/agents/{agent_id}/version', 'PATCH'] as const
}

export function usePatchV1AgentsAgentIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['version']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['version']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[0]
        options: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AgentsAgentIdVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['version']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[0]
        options: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[0]
            options: Parameters<ReturnType<typeof client.v1.agents>['version']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents(params).version.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentsAgentIdVersionsKey(
  params: Parameters<typeof client.v1.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.agents>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/{agent_id}/versions', params, keyArgs] as const
}

export function useGetV1AgentsAgentIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsAgentIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AgentsAgentIdVersionsVersionKey(
  params: Parameters<typeof client.v1.agents>[0],
  params2: Parameters<ReturnType<typeof client.v1.agents>['versions']>[0],
) {
  return ['v1', '/v1/agents/{agent_id}/versions/{version}', params, params2] as const
}

export function useGetV1AgentsAgentIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  params2: Parameters<ReturnType<typeof client.v1.agents>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdVersionsVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsAgentIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  params2: Parameters<ReturnType<typeof client.v1.agents>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdVersionsVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.agents>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AgentsAgentIdAliasesKey(params: Parameters<typeof client.v1.agents>[0]) {
  return ['v1', '/v1/agents/{agent_id}/aliases', params] as const
}

export function useGetV1AgentsAgentIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsAgentIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsAgentIdAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AgentsAgentIdAliasesKey() {
  return ['v1', '/v1/agents/{agent_id}/aliases', 'PUT'] as const
}

export function usePutV1AgentsAgentIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AgentsAgentIdAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[0]
            options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents(params).aliases.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AgentsAgentIdAliasesKey() {
  return ['v1', '/v1/agents/{agent_id}/aliases', 'DELETE'] as const
}

export function useDeleteV1AgentsAgentIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AgentsAgentIdAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents>['aliases']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.agents>['aliases']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents(params).aliases.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConversationsStreamKey() {
  return ['v1', '/v1/conversations#stream', 'POST'] as const
}

export function usePostV1ConversationsStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['conversations#stream']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['conversations#stream']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['conversations#stream']['post']>[0]
      options?: Parameters<(typeof client.v1)['conversations#stream']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConversationsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['conversations#stream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['conversations#stream']['post']>[0]
        options?: Parameters<(typeof client.v1)['conversations#stream']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['conversations#stream']['post']>[0]
            options?: Parameters<(typeof client.v1)['conversations#stream']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['conversations#stream'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConversationsConversationIdRestartStreamKey() {
  return ['v1', '/v1/conversations/{conversation_id}/restart#stream', 'POST'] as const
}

export function usePostV1ConversationsConversationIdRestartStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.conversations>['restart#stream']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConversationsConversationIdRestartStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.conversations>['restart#stream']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.conversations>['restart#stream']['post']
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
              ReturnType<typeof client.v1.conversations>['restart#stream']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.conversations>['restart#stream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .conversations(params)
          ['restart#stream'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FilesKey(options?: Parameters<typeof client.v1.files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files', keyArgs] as const
}

export function useGetV1Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.files.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.files.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FilesKey() {
  return ['v1', '/v1/files', 'POST'] as const
}

export function usePostV1Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.files.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.files.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.files.post>[0]
      options?: Parameters<typeof client.v1.files.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.files.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.files.post>[0]
        options?: Parameters<typeof client.v1.files.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.files.post>[0]
            options?: Parameters<typeof client.v1.files.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FilesFileIdKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_id}', params] as const
}

export function useGetV1FilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1FilesFileIdKey() {
  return ['v1', '/v1/files/{file_id}', 'DELETE'] as const
}

export function useDeleteV1FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.files>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.files>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.files>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.files>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.files(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FilesFileIdContentKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_id}/content', params] as const
}

export function useGetV1FilesFileIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.files>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesFileIdContentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FilesFileIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.files>['content']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesFileIdContentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['content']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files(params).content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FilesFileIdUrlKey(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_id}/url', params, keyArgs] as const
}

export function useGetV1FilesFileIdUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.files>['url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesFileIdUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files(params).url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FilesFileIdUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.files>['url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FilesFileIdUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.files>['url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.files(params).url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1FineTuningModelsModelIdKey() {
  return ['v1', '/v1/fine_tuning/models/{model_id}', 'PATCH'] as const
}

export function usePatchV1FineTuningModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fine_tuning.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1FineTuningModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.fine_tuning
          .models(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FineTuningModelsModelIdArchiveKey() {
  return ['v1', '/v1/fine_tuning/models/{model_id}/archive', 'POST'] as const
}

export function usePostV1FineTuningModelsModelIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fine_tuning.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FineTuningModelsModelIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.fine_tuning.models>['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.fine_tuning
          .models(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FineTuningModelsModelIdArchiveKey() {
  return ['v1', '/v1/fine_tuning/models/{model_id}/archive', 'DELETE'] as const
}

export function useDeleteV1FineTuningModelsModelIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.fine_tuning.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FineTuningModelsModelIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']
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
              ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.fine_tuning.models>['archive']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.fine_tuning
          .models(params)
          .archive.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BatchJobsKey(options?: Parameters<typeof client.v1.batch.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batch/jobs', keyArgs] as const
}

export function useGetV1BatchJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.batch.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batch.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BatchJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.batch.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batch.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BatchJobsKey() {
  return ['v1', '/v1/batch/jobs', 'POST'] as const
}

export function usePostV1BatchJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batch.jobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.batch.jobs.post>[0]
      options?: Parameters<typeof client.v1.batch.jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BatchJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.batch.jobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.batch.jobs.post>[0]
        options?: Parameters<typeof client.v1.batch.jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.batch.jobs.post>[0]
            options?: Parameters<typeof client.v1.batch.jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batch.jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BatchJobsJobIdKey(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batch/jobs/{job_id}', params, keyArgs] as const
}

export function useGetV1BatchJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchJobsJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batch.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BatchJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchJobsJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batch.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1BatchJobsJobIdKey() {
  return ['v1', '/v1/batch/jobs/{job_id}', 'DELETE'] as const
}

export function useDeleteV1BatchJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BatchJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batch.jobs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BatchJobsJobIdCancelKey() {
  return ['v1', '/v1/batch/jobs/{job_id}/cancel', 'POST'] as const
}

export function usePostV1BatchJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batch.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BatchJobsJobIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batch.jobs>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batch
          .jobs(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ChatCompletionsKey() {
  return ['v1', '/v1/chat/completions', 'POST'] as const
}

export function usePostV1ChatCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.completions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.chat.completions.post>[0]
      options?: Parameters<typeof client.v1.chat.completions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChatCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.chat.completions.post>[0]
        options?: Parameters<typeof client.v1.chat.completions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.chat.completions.post>[0]
            options?: Parameters<typeof client.v1.chat.completions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chat.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1FimCompletionsKey() {
  return ['v1', '/v1/fim/completions', 'POST'] as const
}

export function usePostV1FimCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.fim.completions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.fim.completions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.fim.completions.post>[0]
      options?: Parameters<typeof client.v1.fim.completions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FimCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.fim.completions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.fim.completions.post>[0]
        options?: Parameters<typeof client.v1.fim.completions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.fim.completions.post>[0]
            options?: Parameters<typeof client.v1.fim.completions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.fim.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AgentsCompletionsKey() {
  return ['v1', '/v1/agents/completions', 'POST'] as const
}

export function usePostV1AgentsCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.completions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agents.completions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.agents.completions.post>[0]
      options?: Parameters<typeof client.v1.agents.completions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentsCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.agents.completions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.agents.completions.post>[0]
        options?: Parameters<typeof client.v1.agents.completions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.agents.completions.post>[0]
            options?: Parameters<typeof client.v1.agents.completions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EmbeddingsKey() {
  return ['v1', '/v1/embeddings', 'POST'] as const
}

export function usePostV1Embeddings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embeddings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.embeddings.post>[0]
      options?: Parameters<typeof client.v1.embeddings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmbeddingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.embeddings.post>[0]
        options?: Parameters<typeof client.v1.embeddings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.embeddings.post>[0]
            options?: Parameters<typeof client.v1.embeddings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.embeddings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ModerationsKey() {
  return ['v1', '/v1/moderations', 'POST'] as const
}

export function usePostV1Moderations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.moderations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.moderations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.moderations.post>[0]
      options?: Parameters<typeof client.v1.moderations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ModerationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.moderations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.moderations.post>[0]
        options?: Parameters<typeof client.v1.moderations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.moderations.post>[0]
            options?: Parameters<typeof client.v1.moderations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.moderations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ChatModerationsKey() {
  return ['v1', '/v1/chat/moderations', 'POST'] as const
}

export function usePostV1ChatModerations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.moderations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chat.moderations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.chat.moderations.post>[0]
      options?: Parameters<typeof client.v1.chat.moderations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChatModerationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.chat.moderations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.chat.moderations.post>[0]
        options?: Parameters<typeof client.v1.chat.moderations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.chat.moderations.post>[0]
            options?: Parameters<typeof client.v1.chat.moderations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chat.moderations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OcrKey() {
  return ['v1', '/v1/ocr', 'POST'] as const
}

export function usePostV1Ocr<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ocr.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ocr.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ocr.post>[0]
      options?: Parameters<typeof client.v1.ocr.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OcrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ocr.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ocr.post>[0]
        options?: Parameters<typeof client.v1.ocr.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ocr.post>[0]
            options?: Parameters<typeof client.v1.ocr.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ocr.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ClassificationsKey() {
  return ['v1', '/v1/classifications', 'POST'] as const
}

export function usePostV1Classifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.classifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.classifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.classifications.post>[0]
      options?: Parameters<typeof client.v1.classifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClassificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.classifications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.classifications.post>[0]
        options?: Parameters<typeof client.v1.classifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.classifications.post>[0]
            options?: Parameters<typeof client.v1.classifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.classifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ChatClassificationsKey() {
  return ['v1', '/v1/chat/classifications', 'POST'] as const
}

export function usePostV1ChatClassifications<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.classifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.chat.classifications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.chat.classifications.post>[0]
      options?: Parameters<typeof client.v1.chat.classifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChatClassificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.chat.classifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.chat.classifications.post>[0]
        options?: Parameters<typeof client.v1.chat.classifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.chat.classifications.post>[0]
            options?: Parameters<typeof client.v1.chat.classifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chat.classifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AudioTranscriptionsKey() {
  return ['v1', '/v1/audio/transcriptions', 'POST'] as const
}

export function usePostV1AudioTranscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.transcriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.audio.transcriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.audio.transcriptions.post>[0]
      options?: Parameters<typeof client.v1.audio.transcriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AudioTranscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.audio.transcriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.audio.transcriptions.post>[0]
        options?: Parameters<typeof client.v1.audio.transcriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.audio.transcriptions.post>[0]
            options?: Parameters<typeof client.v1.audio.transcriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.transcriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AudioTranscriptionsStreamKey() {
  return ['v1', '/v1/audio/transcriptions#stream', 'POST'] as const
}

export function usePostV1AudioTranscriptionsStream<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.audio)['transcriptions#stream']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.audio)['transcriptions#stream']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[0]
      options?: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AudioTranscriptionsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.audio)['transcriptions#stream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[0]
        options?: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[0]
            options?: Parameters<(typeof client.v1.audio)['transcriptions#stream']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio['transcriptions#stream'].post(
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

export function getGetV1LibrariesKey(options?: Parameters<typeof client.v1.libraries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/libraries', keyArgs] as const
}

export function useGetV1Libraries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.libraries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Libraries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.libraries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.libraries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LibrariesKey() {
  return ['v1', '/v1/libraries', 'POST'] as const
}

export function usePostV1Libraries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.libraries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.libraries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.libraries.post>[0]
      options?: Parameters<typeof client.v1.libraries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LibrariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.libraries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.libraries.post>[0]
        options?: Parameters<typeof client.v1.libraries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.libraries.post>[0]
            options?: Parameters<typeof client.v1.libraries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.libraries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdKey(params: Parameters<typeof client.v1.libraries>[0]) {
  return ['v1', '/v1/libraries/{library_id}', params] as const
}

export function useGetV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.libraries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.libraries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1LibrariesLibraryIdKey() {
  return ['v1', '/v1/libraries/{library_id}', 'PUT'] as const
}

export function usePutV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1LibrariesLibraryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.libraries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.libraries>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.libraries(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1LibrariesLibraryIdKey() {
  return ['v1', '/v1/libraries/{library_id}', 'DELETE'] as const
}

export function useDeleteV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1LibrariesLibraryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.libraries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.libraries(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1LibrariesLibraryIdKey() {
  return ['v1', '/v1/libraries/{library_id}', 'PATCH'] as const
}

export function usePatchV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1LibrariesLibraryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.libraries>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.libraries(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdDocumentsKey(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/libraries/{library_id}/documents', params, keyArgs] as const
}

export function useGetV1LibrariesLibraryIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LibrariesLibraryIdDocumentsKey() {
  return ['v1', '/v1/libraries/{library_id}/documents', 'POST'] as const
}

export function usePostV1LibrariesLibraryIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LibrariesLibraryIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.libraries>['documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdDocumentsDocumentIdKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', params, params2] as const
}

export function useGetV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1LibrariesLibraryIdDocumentsDocumentIdKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', 'PUT'] as const
}

export function usePutV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1LibrariesLibraryIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']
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
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1LibrariesLibraryIdDocumentsDocumentIdKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', 'DELETE'] as const
}

export function useDeleteV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1LibrariesLibraryIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1LibrariesLibraryIdDocumentsDocumentIdKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}', 'PATCH'] as const
}

export function usePatchV1LibrariesLibraryIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1LibrariesLibraryIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdDocumentsDocumentIdTextContentKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/text_content',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1LibrariesLibraryIdDocumentsDocumentIdTextContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdTextContentKey(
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
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .text_content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryIdDocumentsDocumentIdTextContent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdTextContentKey(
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
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['text_content']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .text_content.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdDocumentsDocumentIdStatusKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/status',
    params,
    params2,
  ] as const
}

export function useGetV1LibrariesLibraryIdDocumentsDocumentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryIdDocumentsDocumentIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/signed-url',
    params,
    params2,
  ] as const
}

export function useGetV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          ['signed-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdSignedUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          ['signed-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlKey(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
) {
  return [
    'v1',
    '/v1/libraries/{library_id}/documents/{document_id}/extracted-text-signed-url',
    params,
    params2,
  ] as const
}

export function useGetV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.libraries>['documents']
            >['extracted-text-signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.libraries>['documents']
      >['extracted-text-signed-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.libraries>['documents']
            >['extracted-text-signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          ['extracted-text-signed-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.libraries>['documents']
        >['extracted-text-signed-url']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.libraries>['documents']
            >['extracted-text-signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.libraries>['documents']
      >['extracted-text-signed-url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.libraries>['documents']
            >['extracted-text-signed-url']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          ['extracted-text-signed-url'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LibrariesLibraryIdDocumentsDocumentIdReprocessKey() {
  return ['v1', '/v1/libraries/{library_id}/documents/{document_id}/reprocess', 'POST'] as const
}

export function usePostV1LibrariesLibraryIdDocumentsDocumentIdReprocess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  params2: Parameters<ReturnType<typeof client.v1.libraries>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LibrariesLibraryIdDocumentsDocumentIdReprocessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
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
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.libraries>['documents']>['reprocess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .libraries(params)
          .documents(params2)
          .reprocess.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LibrariesLibraryIdShareKey(
  params: Parameters<typeof client.v1.libraries>[0],
) {
  return ['v1', '/v1/libraries/{library_id}/share', params] as const
}

export function useGetV1LibrariesLibraryIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdShareKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries(params).share.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LibrariesLibraryIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LibrariesLibraryIdShareKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.libraries(params).share.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1LibrariesLibraryIdShareKey() {
  return ['v1', '/v1/libraries/{library_id}/share', 'PUT'] as const
}

export function usePutV1LibrariesLibraryIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1LibrariesLibraryIdShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.libraries(params).share.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1LibrariesLibraryIdShareKey() {
  return ['v1', '/v1/libraries/{library_id}/share', 'DELETE'] as const
}

export function useDeleteV1LibrariesLibraryIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1LibrariesLibraryIdShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.libraries>['share']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.libraries>['share']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .libraries(params)
          .share.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityDatasetsKey(
  options?: Parameters<typeof client.v1.observability.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/datasets', keyArgs] as const
}

export function useGetV1ObservabilityDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.datasets.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObservabilityDatasetsKey() {
  return ['v1', '/v1/observability/datasets', 'POST'] as const
}

export function usePostV1ObservabilityDatasets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.datasets.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.datasets.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.datasets.post>[0]
      options?: Parameters<typeof client.v1.observability.datasets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.datasets.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.datasets.post>[0]
        options?: Parameters<typeof client.v1.observability.datasets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.datasets.post>[0]
            options?: Parameters<typeof client.v1.observability.datasets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityDatasetsDatasetIdKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
) {
  return ['v1', '/v1/observability/datasets/{dataset_id}', params] as const
}

export function useGetV1ObservabilityDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ObservabilityDatasetsDatasetIdKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}', 'DELETE'] as const
}

export function useDeleteV1ObservabilityDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ObservabilityDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ObservabilityDatasetsDatasetIdKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}', 'PATCH'] as const
}

export function usePatchV1ObservabilityDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ObservabilityDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityDatasetsDatasetIdRecordsKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/datasets/{dataset_id}/records', params, keyArgs] as const
}

export function useGetV1ObservabilityDatasetsDatasetIdRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityDatasetsDatasetIdRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObservabilityDatasetsDatasetIdRecordsKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/records', 'POST'] as const
}

export function usePostV1ObservabilityDatasetsDatasetIdRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['records']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityDatasetsDatasetIdRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.datasets>['records']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['records']['post']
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
              ReturnType<typeof client.v1.observability.datasets>['records']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.observability.datasets>['records']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .records.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObservabilityDatasetsDatasetIdRecordsBulkKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/records/bulk', 'POST'] as const
}

export function usePostV1ObservabilityDatasetsDatasetIdRecordsBulk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityDatasetsDatasetIdRecordsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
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
              ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.observability.datasets>['records']['bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .records.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromFileKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/imports/from-file', 'POST'] as const
}

export function usePostV1ObservabilityDatasetsDatasetIdImportsFromFile<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityDatasetsDatasetIdImportsFromFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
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
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-file']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .imports['from-file'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromSpansKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/imports/from-spans', 'POST'] as const
}

export function usePostV1ObservabilityDatasetsDatasetIdImportsFromSpans<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityDatasetsDatasetIdImportsFromSpansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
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
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-spans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .imports['from-spans'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObservabilityDatasetsDatasetIdImportsFromDatasetKey() {
  return ['v1', '/v1/observability/datasets/{dataset_id}/imports/from-dataset', 'POST'] as const
}

export function usePostV1ObservabilityDatasetsDatasetIdImportsFromDataset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityDatasetsDatasetIdImportsFromDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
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
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.observability.datasets>['imports']['from-dataset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .imports['from-dataset'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityDatasetsDatasetIdExportsToJsonlKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
) {
  return ['v1', '/v1/observability/datasets/{dataset_id}/exports/to-jsonl', params] as const
}

export function useGetV1ObservabilityDatasetsDatasetIdExportsToJsonl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdExportsToJsonlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .exports['to-jsonl'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityDatasetsDatasetIdExportsToJsonl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdExportsToJsonlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.datasets>['exports']['to-jsonl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .exports['to-jsonl'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityDatasetsDatasetIdTasksTaskIdKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']>[0],
) {
  return ['v1', '/v1/observability/datasets/{dataset_id}/tasks/{task_id}', params, params2] as const
}

export function useGetV1ObservabilityDatasetsDatasetIdTasksTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdTasksTaskIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .tasks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityDatasetsDatasetIdTasksTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdTasksTaskIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .tasks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityDatasetsDatasetIdTasksKey(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/datasets/{dataset_id}/tasks', params, keyArgs] as const
}

export function useGetV1ObservabilityDatasetsDatasetIdTasks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityDatasetsDatasetIdTasks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetsDatasetIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.datasets>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .datasets(params)
          .tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityDatasetRecordsDatasetRecordIdKey(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
) {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}', params] as const
}

export function useGetV1ObservabilityDatasetRecordsDatasetRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetRecordsDatasetRecordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability['dataset-records'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityDatasetRecordsDatasetRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityDatasetRecordsDatasetRecordIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability['dataset-records'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ObservabilityDatasetRecordsDatasetRecordIdKey() {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}', 'DELETE'] as const
}

export function useDeleteV1ObservabilityDatasetRecordsDatasetRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ObservabilityDatasetRecordsDatasetRecordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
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
              ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.observability)['dataset-records']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['dataset-records'](params).delete(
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

export function getPostV1ObservabilityDatasetRecordsBulkDeleteKey() {
  return ['v1', '/v1/observability/dataset-records/bulk-delete', 'POST'] as const
}

export function usePostV1ObservabilityDatasetRecordsBulkDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['dataset-records']['bulk-delete']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.observability)['dataset-records']['bulk-delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityDatasetRecordsBulkDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.observability)['dataset-records']['bulk-delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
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
              (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.observability)['dataset-records']['bulk-delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['dataset-records'][
          'bulk-delete'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ObservabilityDatasetRecordsDatasetRecordIdPayloadKey() {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}/payload', 'PUT'] as const
}

export function usePutV1ObservabilityDatasetRecordsDatasetRecordIdPayload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObservabilityDatasetRecordsDatasetRecordIdPayloadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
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
              ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.observability)['dataset-records']>['payload']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['dataset-records'](
          params,
        ).payload.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesKey() {
  return ['v1', '/v1/observability/dataset-records/{dataset_record_id}/properties', 'PUT'] as const
}

export function usePutV1ObservabilityDatasetRecordsDatasetRecordIdProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['dataset-records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObservabilityDatasetRecordsDatasetRecordIdPropertiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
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
              ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.observability)['dataset-records']>['properties']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['dataset-records'](
          params,
        ).properties.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityPipelinesKey(
  options?: Parameters<typeof client.v1.observability.pipelines.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/pipelines', keyArgs] as const
}

export function useGetV1ObservabilityPipelines<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.pipelines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityPipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityPipelines<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.pipelines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityPipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.pipelines.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObservabilityPipelinesKey() {
  return ['v1', '/v1/observability/pipelines', 'POST'] as const
}

export function usePostV1ObservabilityPipelines<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.pipelines.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.pipelines.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.pipelines.post>[0]
      options?: Parameters<typeof client.v1.observability.pipelines.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityPipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.pipelines.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.pipelines.post>[0]
        options?: Parameters<typeof client.v1.observability.pipelines.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.pipelines.post>[0]
            options?: Parameters<typeof client.v1.observability.pipelines.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.pipelines.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityPipelinesPipelineIdKey(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
) {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}', params] as const
}

export function useGetV1ObservabilityPipelinesPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityPipelinesPipelineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.pipelines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityPipelinesPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityPipelinesPipelineIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.pipelines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ObservabilityPipelinesPipelineIdKey() {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}', 'PUT'] as const
}

export function usePutV1ObservabilityPipelinesPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ObservabilityPipelinesPipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .pipelines(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ObservabilityPipelinesPipelineIdKey() {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}', 'DELETE'] as const
}

export function useDeleteV1ObservabilityPipelinesPipelineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ObservabilityPipelinesPipelineIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.pipelines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.observability.pipelines>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .pipelines(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObservabilityLogsSearchKey() {
  return ['v1', '/v1/observability/logs/search', 'POST'] as const
}

export function usePostV1ObservabilityLogsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.logs.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.logs.search.post>[0]
      options?: Parameters<typeof client.v1.observability.logs.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityLogsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.logs.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.logs.search.post>[0]
        options?: Parameters<typeof client.v1.observability.logs.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.logs.search.post>[0]
            options?: Parameters<typeof client.v1.observability.logs.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.logs.search.post(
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

export function getPostV1ObservabilityTracesSearchKey() {
  return ['v1', '/v1/observability/traces/search', 'POST'] as const
}

export function usePostV1ObservabilityTracesSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.traces.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.traces.search.post>[0]
      options?: Parameters<typeof client.v1.observability.traces.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityTracesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.traces.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.traces.search.post>[0]
        options?: Parameters<typeof client.v1.observability.traces.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.traces.search.post>[0]
            options?: Parameters<typeof client.v1.observability.traces.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.traces.search.post(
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

export function getPostV1ObservabilityTracesAggregateKey() {
  return ['v1', '/v1/observability/traces/aggregate', 'POST'] as const
}

export function usePostV1ObservabilityTracesAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.aggregate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.traces.aggregate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.traces.aggregate.post>[0]
      options?: Parameters<typeof client.v1.observability.traces.aggregate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityTracesAggregateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.traces.aggregate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.traces.aggregate.post>[0]
        options?: Parameters<typeof client.v1.observability.traces.aggregate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.traces.aggregate.post>[0]
            options?: Parameters<typeof client.v1.observability.traces.aggregate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.traces.aggregate.post(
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

export function getPostV1ObservabilitySpansSearchKey() {
  return ['v1', '/v1/observability/spans/search', 'POST'] as const
}

export function usePostV1ObservabilitySpansSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.spans.search.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilitySpansSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.spans.search.post>[0]
        options?: Parameters<typeof client.v1.observability.spans.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.spans.search.post>[0]
            options?: Parameters<typeof client.v1.observability.spans.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.spans.search.post(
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

export function getPostV1ObservabilitySpansAggregateKey() {
  return ['v1', '/v1/observability/spans/aggregate', 'POST'] as const
}

export function usePostV1ObservabilitySpansAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.aggregate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.aggregate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.spans.aggregate.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.aggregate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilitySpansAggregateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.aggregate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.spans.aggregate.post>[0]
        options?: Parameters<typeof client.v1.observability.spans.aggregate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.spans.aggregate.post>[0]
            options?: Parameters<typeof client.v1.observability.spans.aggregate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.spans.aggregate.post(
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

export function getPostV1ObservabilitySpansEvaluationsAggregateKey() {
  return ['v1', '/v1/observability/spans/evaluations/aggregate', 'POST'] as const
}

export function usePostV1ObservabilitySpansEvaluationsAggregate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.aggregate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.aggregate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilitySpansEvaluationsAggregateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.aggregate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[0]
        options?: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[0]
            options?: Parameters<typeof client.v1.observability.spans.evaluations.aggregate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.spans.evaluations.aggregate.post(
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

export function getPostV1ObservabilitySpansEvaluationsSearchKey() {
  return ['v1', '/v1/observability/spans/evaluations/search', 'POST'] as const
}

export function usePostV1ObservabilitySpansEvaluationsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilitySpansEvaluationsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[0]
        options?: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[0]
            options?: Parameters<typeof client.v1.observability.spans.evaluations.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.spans.evaluations.search.post(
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

export function getPostV1ObservabilitySpansEvaluationsSearchLatestKey() {
  return ['v1', '/v1/observability/spans/evaluations/search/latest', 'POST'] as const
}

export function usePostV1ObservabilitySpansEvaluationsSearchLatest<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.observability.spans.evaluations.search.latest.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[0]
      options?: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilitySpansEvaluationsSearchLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.search.latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[0]
        options?: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.spans.evaluations.search.latest.post>[0]
            options?: Parameters<
              typeof client.v1.observability.spans.evaluations.search.latest.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.spans.evaluations.search.latest.post(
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

export function getPostV1ObservabilityPipelineResultsSearchKey() {
  return ['v1', '/v1/observability/pipeline-results/search', 'POST'] as const
}

export function usePostV1ObservabilityPipelineResultsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['pipeline-results']['search']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.observability)['pipeline-results']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.observability)['pipeline-results']['search']['post']>[0]
      options?: Parameters<
        (typeof client.v1.observability)['pipeline-results']['search']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityPipelineResultsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.observability)['pipeline-results']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.observability)['pipeline-results']['search']['post']>[0]
        options?: Parameters<
          (typeof client.v1.observability)['pipeline-results']['search']['post']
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
              (typeof client.v1.observability)['pipeline-results']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.observability)['pipeline-results']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['pipeline-results'].search.post(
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

export function getGetV1ObservabilityPipelinesPipelineIdResultsFieldsKey(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
) {
  return ['v1', '/v1/observability/pipelines/{pipeline_id}/results/fields', params] as const
}

export function useGetV1ObservabilityPipelinesPipelineIdResultsFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityPipelinesPipelineIdResultsFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .pipelines(params)
          .results.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityPipelinesPipelineIdResultsFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.pipelines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityPipelinesPipelineIdResultsFieldsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.pipelines>['results']['fields']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .pipelines(params)
          .results.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityTracesFieldsKey() {
  return ['v1', '/v1/observability/traces/fields'] as const
}

export function useGetV1ObservabilityTracesFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.traces.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.traces.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityTracesFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.traces.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.traces.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.traces.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityTracesTraceIdKey(
  params: Parameters<typeof client.v1.observability.traces>[0],
) {
  return ['v1', '/v1/observability/traces/{trace_id}', params] as const
}

export function useGetV1ObservabilityTracesTraceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesTraceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.traces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityTracesTraceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesTraceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.traces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityTracesTraceIdSpansKey(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/traces/{trace_id}/spans', params, keyArgs] as const
}

export function useGetV1ObservabilityTracesTraceIdSpans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesTraceIdSpansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .traces(params)
          .spans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityTracesTraceIdSpans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesTraceIdSpansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .traces(params)
          .spans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityLogsFieldsKey() {
  return ['v1', '/v1/observability/logs/fields'] as const
}

export function useGetV1ObservabilityLogsFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.logs.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityLogsFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.logs.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityLogsFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.logs.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityLogsFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.logs.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.logs.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilitySpansFieldsKey() {
  return ['v1', '/v1/observability/spans/fields'] as const
}

export function useGetV1ObservabilitySpansFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.spans.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.spans.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilitySpansFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.spans.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.spans.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilitySpansEvaluationsFieldsKey() {
  return ['v1', '/v1/observability/spans/evaluations/fields'] as const
}

export function useGetV1ObservabilitySpansEvaluationsFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.spans.evaluations.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansEvaluationsFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability.spans.evaluations.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilitySpansEvaluationsFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.spans.evaluations.fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansEvaluationsFieldsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.spans.evaluations.fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability.spans.evaluations.fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityTracesFieldsFieldNameOptionsKey(
  params: Parameters<typeof client.v1.observability.traces.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.traces.fields>['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/traces/fields/{field_name}/options', params, keyArgs] as const
}

export function useGetV1ObservabilityTracesFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.traces.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.traces
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityTracesFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.traces.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.traces.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.traces
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityLogsFieldsFieldNameOptionsKey(
  params: Parameters<typeof client.v1.observability.logs.fields>[0],
  options?: Parameters<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/logs/fields/{field_name}/options', params, keyArgs] as const
}

export function useGetV1ObservabilityLogsFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.logs.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.logs.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityLogsFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.logs
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityLogsFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.logs.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.logs.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityLogsFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.logs.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.logs
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilitySpansFieldsFieldNameOptionsKey(
  params: Parameters<typeof client.v1.observability.spans.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.spans.fields>['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/spans/fields/{field_name}/options', params, keyArgs] as const
}

export function useGetV1ObservabilitySpansFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.spans
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilitySpansFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.spans.fields>['options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.spans
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsKey(
  params: Parameters<typeof client.v1.observability.spans.evaluations.fields>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/spans/evaluations/fields/{field_name}/options',
    params,
    keyArgs,
  ] as const
}

export function useGetV1ObservabilitySpansEvaluationsFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.evaluations.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.spans.evaluations
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilitySpansEvaluationsFieldsFieldNameOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.spans.evaluations.fields>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilitySpansEvaluationsFieldsFieldNameOptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.spans.evaluations.fields>['options']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.spans.evaluations
          .fields(params)
          .options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityTracesTraceIdSpansSpanIdKey(
  params: Parameters<typeof client.v1.observability.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/traces/{trace_id}/spans/{span_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ObservabilityTracesTraceIdSpansSpanId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesTraceIdSpansSpanIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .traces(params)
          .spans(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityTracesTraceIdSpansSpanId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.traces>[0],
  params2: Parameters<ReturnType<typeof client.v1.observability.traces>['spans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityTracesTraceIdSpansSpanIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.observability.traces>['spans']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .traces(params)
          .spans(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityProjectsKey(
  options?: Parameters<typeof client.v1.observability.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/projects', keyArgs] as const
}

export function useGetV1ObservabilityProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.projects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityProjectsProjectSlugKey(
  params: Parameters<typeof client.v1.observability.projects>[0],
) {
  return ['v1', '/v1/observability/projects/{project_slug}', params] as const
}

export function useGetV1ObservabilityProjectsProjectSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityProjectsProjectSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityProjectsProjectSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityProjectsProjectSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityProjectsProjectSlugEvaluationsV2Key(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/projects/{project_slug}/evaluations_v2',
    params,
    keyArgs,
  ] as const
}

export function useGetV1ObservabilityProjectsProjectSlugEvaluationsV2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityProjectsProjectSlugEvaluationsV2Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .projects(params)
          .evaluations_v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityProjectsProjectSlugEvaluationsV2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityProjectsProjectSlugEvaluationsV2Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.projects>['evaluations_v2']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .projects(params)
          .evaluations_v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityEvaluationsV2EvaluationSlugKey(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
) {
  return ['v1', '/v1/observability/evaluations_v2/{evaluation_slug}', params] as const
}

export function useGetV1ObservabilityEvaluationsV2EvaluationSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationsV2EvaluationSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .evaluations_v2(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityEvaluationsV2EvaluationSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationsV2EvaluationSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.evaluations_v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .evaluations_v2(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchKey() {
  return ['v1', '/v1/observability/evaluations_v2/{evaluation_slug}/runs/search', 'POST'] as const
}

export function usePostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.evaluations_v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityEvaluationsV2EvaluationSlugRunsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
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
              ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.observability.evaluations_v2>['runs']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .evaluations_v2(params)
          .runs.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ObservabilityEvaluationRunsV2SearchKey() {
  return ['v1', '/v1/observability/evaluation-runs_v2/search', 'POST'] as const
}

export function usePostV1ObservabilityEvaluationRunsV2Search<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>[0]
      options?: Parameters<
        (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityEvaluationRunsV2SearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']['search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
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
              (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.observability)['evaluation-runs_v2']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['evaluation-runs_v2'].search.post(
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

export function getGetV1ObservabilityEvaluationRunsV2RunIdKey(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
) {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}', params] as const
}

export function useGetV1ObservabilityEvaluationRunsV2RunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationRunsV2RunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability['evaluation-runs_v2'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityEvaluationRunsV2RunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationRunsV2RunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability['evaluation-runs_v2'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityEvaluationRunsV2RunIdStatisticsKey(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
) {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}/statistics', params] as const
}

export function useGetV1ObservabilityEvaluationRunsV2RunIdStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationRunsV2RunIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability['evaluation-runs_v2'](params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityEvaluationRunsV2RunIdStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationRunsV2RunIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.observability['evaluation-runs_v2'](params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeKey() {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}/statistics/compute', 'POST'] as const
}

export function usePostV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['statistics']['compute']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['statistics']['compute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['statistics']['compute']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['statistics']['compute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityEvaluationRunsV2RunIdStatisticsComputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['statistics']['compute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['statistics']['compute']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['statistics']['compute']['post']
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
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['statistics']['compute']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['statistics']['compute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['evaluation-runs_v2'](
          params,
        ).statistics.compute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdKey(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
  >[0],
) {
  return [
    'v1',
    '/v1/observability/evaluation-runs_v2/{run_id}/records/{record_id}',
    params,
    params2,
  ] as const
}

export function useGetV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability['evaluation-runs_v2'](params)
          .records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityEvaluationRunsV2RunIdRecordsRecordIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.observability)['evaluation-runs_v2']>['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability['evaluation-runs_v2'](params)
          .records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObservabilityEvaluationRunsV2RunIdRecordsSearchKey() {
  return ['v1', '/v1/observability/evaluation-runs_v2/{run_id}/records/search', 'POST'] as const
}

export function usePostV1ObservabilityEvaluationRunsV2RunIdRecordsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.observability)['evaluation-runs_v2']
        >['records']['search']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.observability)['evaluation-runs_v2']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['records']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['records']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['records']['search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityEvaluationRunsV2RunIdRecordsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.observability)['evaluation-runs_v2']
            >['records']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['records']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v1.observability)['evaluation-runs_v2']
          >['records']['search']['post']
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
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['records']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1.observability)['evaluation-runs_v2']
              >['records']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability['evaluation-runs_v2'](
          params,
        ).records.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityOptimizationsKey(
  options?: Parameters<typeof client.v1.observability.optimizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/optimizations', keyArgs] as const
}

export function useGetV1ObservabilityOptimizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.optimizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityOptimizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityOptimizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.optimizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityOptimizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.optimizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.optimizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityOptimizationsOptimizationIdKey(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
) {
  return ['v1', '/v1/observability/optimizations/{optimization_id}', params] as const
}

export function useGetV1ObservabilityOptimizationsOptimizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.optimizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityOptimizationsOptimizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .optimizations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityOptimizationsOptimizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.optimizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityOptimizationsOptimizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.optimizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .optimizations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityOptimizationsOptimizationIdTrialsKey(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.observability.optimizations>['trials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/observability/optimizations/{optimization_id}/trials',
    params,
    keyArgs,
  ] as const
}

export function useGetV1ObservabilityOptimizationsOptimizationIdTrials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.optimizations>['trials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityOptimizationsOptimizationIdTrialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .optimizations(params)
          .trials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityOptimizationsOptimizationIdTrials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.optimizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.observability.optimizations>['trials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityOptimizationsOptimizationIdTrialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.observability.optimizations>['trials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability
          .optimizations(params)
          .trials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ObservabilityScorersKey(
  options?: Parameters<typeof client.v1.observability.scorers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/observability/scorers', keyArgs] as const
}

export function useGetV1ObservabilityScorers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.scorers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityScorersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.scorers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityScorers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.observability.scorers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityScorersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.scorers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.scorers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ObservabilityScorersKey() {
  return ['v1', '/v1/observability/scorers', 'POST'] as const
}

export function usePostV1ObservabilityScorers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.observability.scorers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.observability.scorers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.observability.scorers.post>[0]
      options?: Parameters<typeof client.v1.observability.scorers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ObservabilityScorersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.observability.scorers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.observability.scorers.post>[0]
        options?: Parameters<typeof client.v1.observability.scorers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.observability.scorers.post>[0]
            options?: Parameters<typeof client.v1.observability.scorers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability.scorers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ObservabilityScorersScorerSlugKey(
  params: Parameters<typeof client.v1.observability.scorers>[0],
) {
  return ['v1', '/v1/observability/scorers/{scorer_slug}', params] as const
}

export function useGetV1ObservabilityScorersScorerSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.scorers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityScorersScorerSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.scorers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ObservabilityScorersScorerSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.scorers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ObservabilityScorersScorerSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.observability.scorers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1ObservabilityScorersScorerSlugKey() {
  return ['v1', '/v1/observability/scorers/{scorer_slug}', 'PATCH'] as const
}

export function usePatchV1ObservabilityScorersScorerSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.observability.scorers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ObservabilityScorersScorerSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.observability.scorers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.observability.scorers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.observability
          .scorers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectorsKey(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors', keyArgs] as const
}

export function useGetV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConnectorsKey() {
  return ['v1', '/v1/connectors', 'POST'] as const
}

export function usePostV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connectors.post>[0]
      options?: Parameters<typeof client.v1.connectors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connectors.post>[0]
        options?: Parameters<typeof client.v1.connectors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connectors.post>[0]
            options?: Parameters<typeof client.v1.connectors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectorsConnectorIdOrNameAuthUrlKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['auth_url']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{connector_id_or_name}/auth_url', params, keyArgs] as const
}

export function useGetV1ConnectorsConnectorIdOrNameAuthUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['auth_url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameAuthUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).auth_url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsConnectorIdOrNameAuthUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['auth_url']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameAuthUrlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['auth_url']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).auth_url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ConnectorsConnectorIdShareKey() {
  return ['v1', '/v1/connectors/{connector_id}/share', 'PUT'] as const
}

export function usePutV1ConnectorsConnectorIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ConnectorsConnectorIdShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors(params).share.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConnectorsConnectorIdShareKey() {
  return ['v1', '/v1/connectors/{connector_id}/share', 'DELETE'] as const
}

export function useDeleteV1ConnectorsConnectorIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectorsConnectorIdShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['share']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['share']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)
          .share.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ConnectorsConnectorIdOrganizationShareKey() {
  return ['v1', '/v1/connectors/{connector_id}/organization/share', 'PUT'] as const
}

export function usePutV1ConnectorsConnectorIdOrganizationShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ConnectorsConnectorIdOrganizationShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['put']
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
              ReturnType<typeof client.v1.connectors>['organization']['share']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.connectors>['organization']['share']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)
          .organization.share.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConnectorsConnectorIdOrganizationShareKey() {
  return ['v1', '/v1/connectors/{connector_id}/organization/share', 'DELETE'] as const
}

export function useDeleteV1ConnectorsConnectorIdOrganizationShare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectorsConnectorIdOrganizationShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['share']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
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
              ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.connectors>['organization']['share']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)
          .organization.share.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorsConnectorIdConsumerScopeActivateKey() {
  return ['v1', '/v1/connectors/{connector_id}/{consumer_scope}/activate', 'POST'] as const
}

export function usePostV1ConnectorsConnectorIdConsumerScopeActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsConnectorIdConsumerScopeActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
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
              ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.connectors>>['activate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)(params2)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorsConnectorIdConsumerScopeDeactivateKey() {
  return ['v1', '/v1/connectors/{connector_id}/{consumer_scope}/deactivate', 'POST'] as const
}

export function usePostV1ConnectorsConnectorIdConsumerScopeDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsConnectorIdConsumerScopeDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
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
              ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.connectors>>['deactivate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)(params2)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorsConnectorIdOrNameToolsToolNameCallKey() {
  return ['v1', '/v1/connectors/{connector_id_or_name}/tools/{tool_name}/call', 'POST'] as const
}

export function usePostV1ConnectorsConnectorIdOrNameToolsToolNameCall<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>['tools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsConnectorIdOrNameToolsToolNameCallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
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
              ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.connectors>['tools']>['call']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)
          .tools(params2)
          .call.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectorsConnectorIdOrNameToolsKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['tools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{connector_id_or_name}/tools', params, keyArgs] as const
}

export function useGetV1ConnectorsConnectorIdOrNameTools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['tools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameToolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).tools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsConnectorIdOrNameTools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['tools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameToolsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['tools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).tools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConnectorsConnectorIdOrNameAuthenticationMethodsKey(
  params: Parameters<typeof client.v1.connectors>[0],
) {
  return ['v1', '/v1/connectors/{connector_id_or_name}/authentication_methods', params] as const
}

export function useGetV1ConnectorsConnectorIdOrNameAuthenticationMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['authentication_methods']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameAuthenticationMethodsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .authentication_methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsConnectorIdOrNameAuthenticationMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['authentication_methods']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameAuthenticationMethodsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['authentication_methods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .authentication_methods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConnectorsConnectorIdOrNameOrganizationCredentialsKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/organization/credentials',
    params,
    keyArgs,
  ] as const
}

export function useGetV1ConnectorsConnectorIdOrNameOrganizationCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameOrganizationCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .organization.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsConnectorIdOrNameOrganizationCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameOrganizationCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['organization']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .organization.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConnectorsConnectorIdOrNameWorkspaceCredentialsKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/workspace/credentials',
    params,
    keyArgs,
  ] as const
}

export function useGetV1ConnectorsConnectorIdOrNameWorkspaceCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameWorkspaceCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .workspace.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsConnectorIdOrNameWorkspaceCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameWorkspaceCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['workspace']['credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .workspace.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ConnectorsConnectorIdOrNameUserCredentialsKey(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors/{connector_id_or_name}/user/credentials', params, keyArgs] as const
}

export function useGetV1ConnectorsConnectorIdOrNameUserCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameUserCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .user.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsConnectorIdOrNameUserCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsConnectorIdOrNameUserCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .connectors(params)
          .user.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ConnectorsConnectorIdOrNameUserCredentialsKey() {
  return ['v1', '/v1/connectors/{connector_id_or_name}/user/credentials', 'DELETE'] as const
}

export function useDeleteV1ConnectorsConnectorIdOrNameUserCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectorsConnectorIdOrNameUserCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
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
              ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.connectors>['user']['credentials']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)
          .user.credentials.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsKey() {
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials',
    'POST',
  ] as const
}

export function usePostV1ConnectorsConnectorIdOrNameConsumerScopeCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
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
              ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)(params2)
          .credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsKey() {
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials',
    'PATCH',
  ] as const
}

export function usePatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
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
              ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)(params2)
          .credentials.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameKey() {
  return [
    'v1',
    '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials/{credentials_name}',
    'DELETE',
  ] as const
}

export function useDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  params2: Parameters<ReturnType<typeof client.v1.connectors>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']>['delete']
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
                ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.connectors>>['credentials']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)(params2)
          .credentials(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudioVoicesKey(options?: Parameters<typeof client.v1.audio.voices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/voices', keyArgs] as const
}

export function useGetV1AudioVoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audio.voices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioVoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.voices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioVoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audio.voices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioVoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.audio.voices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.voices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AudioVoicesKey() {
  return ['v1', '/v1/audio/voices', 'POST'] as const
}

export function usePostV1AudioVoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.voices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.voices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.audio.voices.post>[0]
      options?: Parameters<typeof client.v1.audio.voices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AudioVoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.audio.voices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.audio.voices.post>[0]
        options?: Parameters<typeof client.v1.audio.voices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.audio.voices.post>[0]
            options?: Parameters<typeof client.v1.audio.voices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.voices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudioVoicesVoiceIdKey(
  params: Parameters<typeof client.v1.audio.voices>[0],
) {
  return ['v1', '/v1/audio/voices/{voice_id}', params] as const
}

export function useGetV1AudioVoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioVoicesVoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.voices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioVoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioVoicesVoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.voices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AudioVoicesVoiceIdKey() {
  return ['v1', '/v1/audio/voices/{voice_id}', 'DELETE'] as const
}

export function useDeleteV1AudioVoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AudioVoicesVoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audio.voices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.voices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AudioVoicesVoiceIdKey() {
  return ['v1', '/v1/audio/voices/{voice_id}', 'PATCH'] as const
}

export function usePatchV1AudioVoicesVoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AudioVoicesVoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audio.voices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.voices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudioVoicesVoiceIdSampleKey(
  params: Parameters<typeof client.v1.audio.voices>[0],
) {
  return ['v1', '/v1/audio/voices/{voice_id}/sample', params] as const
}

export function useGetV1AudioVoicesVoiceIdSample<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['sample']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioVoicesVoiceIdSampleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.voices(params).sample.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioVoicesVoiceIdSample<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.voices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.voices>['sample']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioVoicesVoiceIdSampleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.voices>['sample']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.voices(params).sample.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AudioSessionsKey() {
  return ['v1', '/v1/audio/sessions', 'POST'] as const
}

export function usePostV1AudioSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.audio.sessions.post>[0]
      options?: Parameters<typeof client.v1.audio.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AudioSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.audio.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.audio.sessions.post>[0]
        options?: Parameters<typeof client.v1.audio.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.audio.sessions.post>[0]
            options?: Parameters<typeof client.v1.audio.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudioSessionsSessionIdKey(
  params: Parameters<typeof client.v1.audio.sessions>[0],
) {
  return ['v1', '/v1/audio/sessions/{session_id}', params] as const
}

export function useGetV1AudioSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AudioSessionsSessionIdKey() {
  return ['v1', '/v1/audio/sessions/{session_id}', 'DELETE'] as const
}

export function useDeleteV1AudioSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AudioSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.sessions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AudioSessionsSessionIdKey() {
  return ['v1', '/v1/audio/sessions/{session_id}', 'PATCH'] as const
}

export function usePatchV1AudioSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AudioSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audio.sessions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.sessions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudioAgentsKey(options?: Parameters<typeof client.v1.audio.agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents', keyArgs] as const
}

export function useGetV1AudioAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audio.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.audio.agents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.audio.agents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AudioAgentsKey() {
  return ['v1', '/v1/audio/agents', 'POST'] as const
}

export function usePostV1AudioAgents<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audio.agents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audio.agents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.audio.agents.post>[0]
      options?: Parameters<typeof client.v1.audio.agents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AudioAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.audio.agents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.audio.agents.post>[0]
        options?: Parameters<typeof client.v1.audio.agents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.audio.agents.post>[0]
            options?: Parameters<typeof client.v1.audio.agents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudioAgentsAgentIdKey(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents/{agent_id}', params, keyArgs] as const
}

export function useGetV1AudioAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsAgentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsAgentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AudioAgentsAgentIdKey() {
  return ['v1', '/v1/audio/agents/{agent_id}', 'PUT'] as const
}

export function usePutV1AudioAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AudioAgentsAgentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audio.agents>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.agents(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AudioAgentsAgentIdKey() {
  return ['v1', '/v1/audio/agents/{agent_id}', 'DELETE'] as const
}

export function useDeleteV1AudioAgentsAgentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AudioAgentsAgentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.audio.agents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audio.agents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AudioAgentsAgentIdVersionsKey(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents/{agent_id}/versions', params, keyArgs] as const
}

export function useGetV1AudioAgentsAgentIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsAgentIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioAgentsAgentIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsAgentIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AudioAgentsAgentIdSessionsKey(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: Parameters<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/audio/agents/{agent_id}/sessions', params, keyArgs] as const
}

export function useGetV1AudioAgentsAgentIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsAgentIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AudioAgentsAgentIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.audio.agents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AudioAgentsAgentIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.audio.agents>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.audio.agents(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2AudioVoicesKey(options?: Parameters<typeof client.v2.audio.voices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/voices', keyArgs] as const
}

export function useGetV2AudioVoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.voices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.audio.voices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AudioVoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.audio.voices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2AudioVoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.voices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.audio.voices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2AudioVoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.audio.voices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.audio.voices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}', params, keyArgs] as const
}

export function useGetV1WorkflowsExecutionsExecutionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.executions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.executions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdHistoryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/history', params, keyArgs] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsExecutionsExecutionIdSignalsKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/signals', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsExecutionIdSignals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['signals']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsExecutionIdSignalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['signals']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['signals']['post']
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
              ReturnType<typeof client.v1.workflows.executions>['signals']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.executions>['signals']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .signals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsExecutionsExecutionIdQueriesKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/queries', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsExecutionIdQueries<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['queries']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsExecutionIdQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['queries']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['queries']['post']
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
              ReturnType<typeof client.v1.workflows.executions>['queries']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.executions>['queries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .queries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsExecutionsExecutionIdTerminateKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/terminate', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsExecutionIdTerminate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['terminate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsExecutionIdTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.executions>['terminate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['terminate']['post']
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
              ReturnType<typeof client.v1.workflows.executions>['terminate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.executions>['terminate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .terminate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsExecutionsTerminateKey() {
  return ['v1', '/v1/workflows/executions/terminate', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsTerminate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.executions.terminate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.executions.terminate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workflows.executions.terminate.post>[0]
      options?: Parameters<typeof client.v1.workflows.executions.terminate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsTerminateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.executions.terminate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workflows.executions.terminate.post>[0]
        options?: Parameters<typeof client.v1.workflows.executions.terminate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workflows.executions.terminate.post>[0]
            options?: Parameters<typeof client.v1.workflows.executions.terminate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows.executions.terminate.post(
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

export function getPostV1WorkflowsExecutionsExecutionIdCancelKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/cancel', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsExecutionIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsExecutionIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['cancel']['post']>[1]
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
              ReturnType<typeof client.v1.workflows.executions>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.executions>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsExecutionsCancelKey() {
  return ['v1', '/v1/workflows/executions/cancel', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.executions.cancel.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.executions.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workflows.executions.cancel.post>[0]
      options?: Parameters<typeof client.v1.workflows.executions.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.executions.cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workflows.executions.cancel.post>[0]
        options?: Parameters<typeof client.v1.workflows.executions.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workflows.executions.cancel.post>[0]
            options?: Parameters<typeof client.v1.workflows.executions.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows.executions.cancel.post(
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

export function getPostV1WorkflowsExecutionsExecutionIdResetKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/reset', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsExecutionIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsExecutionIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows.executions>['reset']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.executions>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsExecutionsExecutionIdUpdatesKey() {
  return ['v1', '/v1/workflows/executions/{execution_id}/updates', 'POST'] as const
}

export function usePostV1WorkflowsExecutionsExecutionIdUpdates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['updates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsExecutionsExecutionIdUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.executions>['updates']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.executions>['updates']['post']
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
              ReturnType<typeof client.v1.workflows.executions>['updates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.executions>['updates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .updates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdTraceInfoKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
) {
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/info', params] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdTraceInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdTraceInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdTraceOtelKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
) {
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/otel', params] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdTraceOtel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceOtelKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.otel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdTraceOtel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceOtelKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['otel']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.otel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdTraceSummaryKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
) {
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/summary', params] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdTraceSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdTraceSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdTraceEventsKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/trace/events', params, keyArgs] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdTraceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdTraceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdTraceEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['trace']['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .trace.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdStreamKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/stream', params, keyArgs] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['stream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdLogsKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/logs', params, keyArgs] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.executions(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.executions(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsExecutionsExecutionIdLogsStreamKey(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/executions/{execution_id}/logs/stream', params, keyArgs] as const
}

export function useGetV1WorkflowsExecutionsExecutionIdLogsStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdLogsStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .logs.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsExecutionsExecutionIdLogsStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.executions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsExecutionsExecutionIdLogsStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.executions>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .executions(params)
          .logs.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsWorkflowNameMetricsKey(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/{workflow_name}/metrics', params, keyArgs] as const
}

export function useGetV1WorkflowsWorkflowNameMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows>['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsWorkflowNameMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows(params).metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsWorkflowNameMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows>['metrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsWorkflowNameMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows(params).metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsRunsKey(
  options?: Parameters<typeof client.v1.workflows.runs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/runs', keyArgs] as const
}

export function useGetV1WorkflowsRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.workflows.runs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsRunsRunIdKey(
  params: Parameters<typeof client.v1.workflows.runs>[0],
) {
  return ['v1', '/v1/workflows/runs/{run_id}', params] as const
}

export function useGetV1WorkflowsRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRunsRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRunsRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsRunsRunIdHistoryKey(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/runs/{run_id}/history', params, keyArgs] as const
}

export function useGetV1WorkflowsRunsRunIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRunsRunIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.runs(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsRunsRunIdHistory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.runs>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRunsRunIdHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.runs>['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.runs(params).history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsSchedulesKey(
  options?: Parameters<typeof client.v1.workflows.schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/schedules', keyArgs] as const
}

export function useGetV1WorkflowsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.schedules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsSchedulesKey() {
  return ['v1', '/v1/workflows/schedules', 'POST'] as const
}

export function usePostV1WorkflowsSchedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.schedules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.schedules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workflows.schedules.post>[0]
      options?: Parameters<typeof client.v1.workflows.schedules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.schedules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workflows.schedules.post>[0]
        options?: Parameters<typeof client.v1.workflows.schedules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workflows.schedules.post>[0]
            options?: Parameters<typeof client.v1.workflows.schedules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows.schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsSchedulesScheduleIdKey(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
) {
  return ['v1', '/v1/workflows/schedules/{schedule_id}', params] as const
}

export function useGetV1WorkflowsSchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsSchedulesScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsSchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsSchedulesScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1WorkflowsSchedulesScheduleIdKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}', 'DELETE'] as const
}

export function useDeleteV1WorkflowsSchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WorkflowsSchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .schedules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1WorkflowsSchedulesScheduleIdKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}', 'PATCH'] as const
}

export function usePatchV1WorkflowsSchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1WorkflowsSchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .schedules(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsSchedulesScheduleIdPauseKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}/pause', 'POST'] as const
}

export function usePostV1WorkflowsSchedulesScheduleIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsSchedulesScheduleIdPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['pause']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.schedules>['pause']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .schedules(params)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsSchedulesScheduleIdResumeKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}/resume', 'POST'] as const
}

export function usePostV1WorkflowsSchedulesScheduleIdResume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsSchedulesScheduleIdResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['resume']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.schedules>['resume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .schedules(params)
          .resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsSchedulesScheduleIdTriggerKey() {
  return ['v1', '/v1/workflows/schedules/{schedule_id}/trigger', 'POST'] as const
}

export function usePostV1WorkflowsSchedulesScheduleIdTrigger<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsSchedulesScheduleIdTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.schedules>['trigger']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .schedules(params)
          .trigger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsEventsStreamKey(
  options?: Parameters<typeof client.v1.workflows.events.stream.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/events/stream', keyArgs] as const
}

export function useGetV1WorkflowsEventsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.events.stream.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsEventsStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.events.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsEventsStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.events.stream.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsEventsStreamKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.events.stream.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.events.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsEventsListKey(
  options?: Parameters<typeof client.v1.workflows.events.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/events/list', keyArgs] as const
}

export function useGetV1WorkflowsEventsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.events.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsEventsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.events.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsEventsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.events.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsEventsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.events.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.events.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsDeploymentsDeploymentIdUnhardenKey() {
  return ['v1', '/v1/workflows/deployments/{deployment_id}/unharden', 'POST'] as const
}

export function usePostV1WorkflowsDeploymentsDeploymentIdUnharden<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsDeploymentsDeploymentIdUnhardenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']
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
              ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.deployments>['unharden']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .unharden.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsDeploymentsKey(
  options?: Parameters<typeof client.v1.workflows.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments', keyArgs] as const
}

export function useGetV1WorkflowsDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsDeploymentsKey() {
  return ['v1', '/v1/workflows/deployments', 'POST'] as const
}

export function usePostV1WorkflowsDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.deployments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.deployments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workflows.deployments.post>[0]
      options?: Parameters<typeof client.v1.workflows.deployments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.deployments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workflows.deployments.post>[0]
        options?: Parameters<typeof client.v1.workflows.deployments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workflows.deployments.post>[0]
            options?: Parameters<typeof client.v1.workflows.deployments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows.deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsDeploymentsNameKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}', params, keyArgs] as const
}

export function useGetV1WorkflowsDeploymentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsDeploymentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1WorkflowsDeploymentsNameKey() {
  return ['v1', '/v1/workflows/deployments/{name}', 'DELETE'] as const
}

export function useDeleteV1WorkflowsDeploymentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WorkflowsDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1WorkflowsDeploymentsNameKey() {
  return ['v1', '/v1/workflows/deployments/{name}', 'PATCH'] as const
}

export function usePatchV1WorkflowsDeploymentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1WorkflowsDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsDeploymentsNameStopKey() {
  return ['v1', '/v1/workflows/deployments/{name}/stop', 'POST'] as const
}

export function usePostV1WorkflowsDeploymentsNameStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsDeploymentsNameStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['stop']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.deployments>['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsDeploymentsNameStartKey() {
  return ['v1', '/v1/workflows/deployments/{name}/start', 'POST'] as const
}

export function usePostV1WorkflowsDeploymentsNameStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsDeploymentsNameStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['start']['post']>[1]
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
              ReturnType<typeof client.v1.workflows.deployments>['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.deployments>['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsDeploymentsNameRestartKey() {
  return ['v1', '/v1/workflows/deployments/{name}/restart', 'POST'] as const
}

export function usePostV1WorkflowsDeploymentsNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.deployments>['restart']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsDeploymentsNameRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['restart']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.deployments>['restart']['post']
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
              ReturnType<typeof client.v1.workflows.deployments>['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.deployments>['restart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsDeploymentsNameWorkersKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}/workers', params, keyArgs] as const
}

export function useGetV1WorkflowsDeploymentsNameWorkers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameWorkersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .workers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsDeploymentsNameWorkers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameWorkersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['workers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .workers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsDeploymentsNameArchiveKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
) {
  return ['v1', '/v1/workflows/deployments/{name}/archive', params] as const
}

export function useGetV1WorkflowsDeploymentsNameArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameArchiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .archive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsDeploymentsNameArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameArchiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['archive']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .archive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsDeploymentsArchivesKey() {
  return ['v1', '/v1/workflows/deployments/archives', 'POST'] as const
}

export function usePostV1WorkflowsDeploymentsArchives<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.deployments.archives.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.deployments.archives.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workflows.deployments.archives.post>[0]
      options?: Parameters<typeof client.v1.workflows.deployments.archives.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsDeploymentsArchivesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.deployments.archives.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workflows.deployments.archives.post>[0]
        options?: Parameters<typeof client.v1.workflows.deployments.archives.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workflows.deployments.archives.post>[0]
            options?: Parameters<typeof client.v1.workflows.deployments.archives.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows.deployments.archives.post(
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

export function getGetV1WorkflowsDeploymentsNameLogsKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}/logs', params, keyArgs] as const
}

export function useGetV1WorkflowsDeploymentsNameLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsDeploymentsNameLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsDeploymentsNameLogsStreamKey(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/deployments/{name}/logs/stream', params, keyArgs] as const
}

export function useGetV1WorkflowsDeploymentsNameLogsStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameLogsStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .logs.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsDeploymentsNameLogsStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsDeploymentsNameLogsStreamKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.deployments>['logs']['stream']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows
          .deployments(params)
          .logs.stream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsKey(options?: Parameters<typeof client.v1.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows', keyArgs] as const
}

export function useGetV1Workflows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Workflows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WorkflowsRegistrationsKey(
  options?: Parameters<typeof client.v1.workflows.registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/registrations', keyArgs] as const
}

export function useGetV1WorkflowsRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRegistrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsRegistrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.workflows.registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRegistrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WorkflowsWorkflowIdentifierExecuteKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/execute', 'POST'] as const
}

export function usePostV1WorkflowsWorkflowIdentifierExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['execute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsWorkflowIdentifierExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['execute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workflows(params)
          .execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteKey() {
  return ['v1', '/v1/workflows/registrations/{workflow_registration_id}/execute', 'POST'] as const
}

export function usePostV1WorkflowsRegistrationsWorkflowRegistrationIdExecute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.registrations>['execute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsRegistrationsWorkflowRegistrationIdExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows.registrations>['execute']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.workflows.registrations>['execute']['post']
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
              ReturnType<typeof client.v1.workflows.registrations>['execute']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.workflows.registrations>['execute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows
          .registrations(params)
          .execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsWorkflowIdentifierKey(
  params: Parameters<typeof client.v1.workflows>[0],
) {
  return ['v1', '/v1/workflows/{workflow_identifier}', params] as const
}

export function useGetV1WorkflowsWorkflowIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsWorkflowIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsWorkflowIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsWorkflowIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowIdentifierKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkflowsRegistrationsWorkflowRegistrationIdKey(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: Parameters<ReturnType<typeof client.v1.workflows.registrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workflows/registrations/{workflow_registration_id}', params, keyArgs] as const
}

export function useGetV1WorkflowsRegistrationsWorkflowRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.registrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRegistrationsWorkflowRegistrationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.registrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkflowsRegistrationsWorkflowRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows.registrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.workflows.registrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkflowsRegistrationsWorkflowRegistrationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows.registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workflows.registrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WorkflowsArchiveKey() {
  return ['v1', '/v1/workflows/archive', 'PUT'] as const
}

export function usePutV1WorkflowsArchive<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.archive.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.archive.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workflows.archive.put>[0]
      options?: Parameters<typeof client.v1.workflows.archive.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.workflows.archive.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workflows.archive.put>[0]
        options?: Parameters<typeof client.v1.workflows.archive.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workflows.archive.put>[0]
            options?: Parameters<typeof client.v1.workflows.archive.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows.archive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WorkflowsUnarchiveKey() {
  return ['v1', '/v1/workflows/unarchive', 'PUT'] as const
}

export function usePutV1WorkflowsUnarchive<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workflows.unarchive.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workflows.unarchive.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workflows.unarchive.put>[0]
      options?: Parameters<typeof client.v1.workflows.unarchive.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workflows.unarchive.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workflows.unarchive.put>[0]
        options?: Parameters<typeof client.v1.workflows.unarchive.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workflows.unarchive.put>[0]
            options?: Parameters<typeof client.v1.workflows.unarchive.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows.unarchive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkflowsWorkflowIdentifierTagsKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/tags', 'POST'] as const
}

export function usePostV1WorkflowsWorkflowIdentifierTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkflowsWorkflowIdentifierTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowIdentifierArchiveKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/archive', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowIdentifierArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['archive']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['archive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowIdentifierArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['archive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['archive']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workflows(params).archive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WorkflowsWorkflowIdentifierUnarchiveKey() {
  return ['v1', '/v1/workflows/{workflow_identifier}/unarchive', 'PUT'] as const
}

export function usePutV1WorkflowsWorkflowIdentifierUnarchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WorkflowsWorkflowIdentifierUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workflows>['unarchive']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.workflows>['unarchive']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .workflows(params)
          .unarchive.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RagIngestionPipelineConfigurationsKey() {
  return ['v1', '/v1/rag/ingestion_pipeline_configurations'] as const
}

export function useGetV1RagIngestionPipelineConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RagIngestionPipelineConfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.rag.ingestion_pipeline_configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RagIngestionPipelineConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RagIngestionPipelineConfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.rag.ingestion_pipeline_configurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1RagIngestionPipelineConfigurationsKey() {
  return ['v1', '/v1/rag/ingestion_pipeline_configurations', 'PUT'] as const
}

export function usePutV1RagIngestionPipelineConfigurations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[0]
      options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1RagIngestionPipelineConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[0]
        options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[0]
            options?: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.rag.ingestion_pipeline_configurations.put(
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

export function getPutV1RagIngestionPipelineConfigurationsIdRunInfoKey() {
  return ['v1', '/v1/rag/ingestion_pipeline_configurations/{id}/run_info', 'PUT'] as const
}

export function usePutV1RagIngestionPipelineConfigurationsIdRunInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.rag.ingestion_pipeline_configurations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1RagIngestionPipelineConfigurationsIdRunInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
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
              ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.rag.ingestion_pipeline_configurations>['run_info']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.rag
          .ingestion_pipeline_configurations(params)
          .run_info.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ContextSearchIndexesKey(
  options?: Parameters<(typeof client.v1.context)['search-indexes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/context/search-indexes', keyArgs] as const
}

export function useGetV1ContextSearchIndexes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.context)['search-indexes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ContextSearchIndexes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.context)['search-indexes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ContextSearchIndexesKey() {
  return ['v1', '/v1/context/search-indexes', 'POST'] as const
}

export function usePostV1ContextSearchIndexes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.context)['search-indexes']['post']>[0]
      options?: Parameters<(typeof client.v1.context)['search-indexes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ContextSearchIndexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.context)['search-indexes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.context)['search-indexes']['post']>[0]
        options?: Parameters<(typeof client.v1.context)['search-indexes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.context)['search-indexes']['post']>[0]
            options?: Parameters<(typeof client.v1.context)['search-indexes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'].post(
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

export function getGetV1ContextSearchIndexesIndexNameKey(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
) {
  return ['v1', '/v1/context/search-indexes/{index_name}', params] as const
}

export function useGetV1ContextSearchIndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesIndexNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ContextSearchIndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesIndexNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ContextSearchIndexesIndexNameKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}', 'PUT'] as const
}

export function usePutV1ContextSearchIndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ContextSearchIndexesIndexNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).put(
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

export function getDeleteV1ContextSearchIndexesIndexNameKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}', 'DELETE'] as const
}

export function useDeleteV1ContextSearchIndexesIndexName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ContextSearchIndexesIndexNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.context)['search-indexes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).delete(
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

export function getPostV1ContextSearchIndexesIndexNameDocumentsKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/documents', 'POST'] as const
}

export function usePostV1ContextSearchIndexesIndexNameDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ContextSearchIndexesIndexNameDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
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
              ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).documents.post(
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

export function getDeleteV1ContextSearchIndexesIndexNameDocumentsKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/documents', 'DELETE'] as const
}

export function useDeleteV1ContextSearchIndexesIndexNameDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ContextSearchIndexesIndexNameDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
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
              ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.context)['search-indexes']>['documents']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).documents.delete(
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

export function getPostV1ContextSearchIndexesIndexNameSearchKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/search', 'POST'] as const
}

export function usePostV1ContextSearchIndexesIndexNameSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ContextSearchIndexesIndexNameSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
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
              ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.context)['search-indexes']>['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).search.post(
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

export function getPostV1ContextSearchIndexesIndexNameNavigateKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/navigate', 'POST'] as const
}

export function usePostV1ContextSearchIndexesIndexNameNavigate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ContextSearchIndexesIndexNameNavigateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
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
              ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.context)['search-indexes']>['navigate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).navigate.post(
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

export function getPostV1ContextSearchIndexesIndexNameReadKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/read', 'POST'] as const
}

export function usePostV1ContextSearchIndexesIndexNameRead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ContextSearchIndexesIndexNameReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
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
              ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.context)['search-indexes']>['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).read.post(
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

export function getPostV1ContextSearchIndexesIndexNameGrepKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/grep', 'POST'] as const
}

export function usePostV1ContextSearchIndexesIndexNameGrep<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ContextSearchIndexesIndexNameGrepKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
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
              ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.context)['search-indexes']>['grep']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params).grep.post(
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

export function getGetV1ContextSearchIndexesIndexNameChunksChunkIdKey(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>[0],
) {
  return [
    'v1',
    '/v1/context/search-indexes/{index_name}/chunks/{chunk_id}',
    params,
    params2,
  ] as const
}

export function useGetV1ContextSearchIndexesIndexNameChunksChunkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesIndexNameChunksChunkIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'](params)
          .chunks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ContextSearchIndexesIndexNameChunksChunkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesIndexNameChunksChunkIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['chunks']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'](params)
          .chunks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ContextSearchIndexesIndexNameSummaryFieldLanguageKey(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
) {
  return [
    'v1',
    '/v1/context/search-indexes/{index_name}/summary_field/{language}',
    params,
    params2,
  ] as const
}

export function useGetV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesIndexNameSummaryFieldLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'](params)
          .summary_field(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ContextSearchIndexesIndexNameSummaryFieldLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.context['search-indexes'](params)
          .summary_field(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ContextSearchIndexesIndexNameSummaryFieldLanguageKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/summary_field/{language}', 'PUT'] as const
}

export function usePutV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ContextSearchIndexesIndexNameSummaryFieldLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['put']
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
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params)
          .summary_field(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ContextSearchIndexesIndexNameSummaryFieldLanguageKey() {
  return ['v1', '/v1/context/search-indexes/{index_name}/summary_field/{language}', 'POST'] as const
}

export function usePostV1ContextSearchIndexesIndexNameSummaryFieldLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.context)['search-indexes']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ContextSearchIndexesIndexNameSummaryFieldLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
          >['post']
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
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.context)['search-indexes']>['summary_field']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.context['search-indexes'](params)
          .summary_field(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TriggersKey(options?: Parameters<typeof client.v1.triggers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/triggers', keyArgs] as const
}

export function useGetV1Triggers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.triggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TriggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Triggers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.triggers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TriggersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.triggers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.triggers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TriggersKey() {
  return ['v1', '/v1/triggers', 'POST'] as const
}

export function usePostV1Triggers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.triggers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.triggers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.triggers.post>[0]
      options?: Parameters<typeof client.v1.triggers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TriggersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.triggers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.triggers.post>[0]
        options?: Parameters<typeof client.v1.triggers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.triggers.post>[0]
            options?: Parameters<typeof client.v1.triggers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.triggers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TriggersTriggerIdKey(params: Parameters<typeof client.v1.triggers>[0]) {
  return ['v1', '/v1/triggers/{trigger_id}', params] as const
}

export function useGetV1TriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.triggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TriggersTriggerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.triggers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.triggers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TriggersTriggerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.triggers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1TriggersTriggerIdKey() {
  return ['v1', '/v1/triggers/{trigger_id}', 'DELETE'] as const
}

export function useDeleteV1TriggersTriggerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TriggersTriggerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.triggers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.triggers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TriggersTriggerIdEventsKey(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: Parameters<ReturnType<typeof client.v1.triggers>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/triggers/{trigger_id}/events', params, keyArgs] as const
}

export function useGetV1TriggersTriggerIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.triggers>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TriggersTriggerIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.triggers(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TriggersTriggerIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.triggers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.triggers>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TriggersTriggerIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.triggers>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.triggers(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WebhooksKey() {
  return ['v1', '/v1/webhooks'] as const
}

export function useGetV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WebhooksKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.webhooks.post>[0]
        options?: Parameters<typeof client.v1.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.webhooks.post>[0]
            options?: Parameters<typeof client.v1.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WebhooksWebhookIdKey(params: Parameters<typeof client.v1.webhooks>[0]) {
  return ['v1', '/v1/webhooks/{webhook_id}', params] as const
}

export function useGetV1WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1WebhooksWebhookIdKey() {
  return ['v1', '/v1/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteV1WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WebhooksWebhookIdSigningSecretKey(
  params: Parameters<typeof client.v1.webhooks>[0],
) {
  return ['v1', '/v1/webhooks/{webhook_id}/signing-secret', params] as const
}

export function useGetV1WebhooksWebhookIdSigningSecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksWebhookIdSigningSecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .webhooks(params)
          ['signing-secret'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WebhooksWebhookIdSigningSecret<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WebhooksWebhookIdSigningSecretKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['signing-secret']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .webhooks(params)
          ['signing-secret'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersMeKey() {
  return ['v1', '/v1/users/me'] as const
}

export function useGetV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersMeOrganizationsKey(
  options?: Parameters<typeof client.v1.users.me.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/me/organizations', keyArgs] as const
}

export function useGetV1UsersMeOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.me.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersMeOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersMeOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.me.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersMeOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.me.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersMeWorkspacesKey(
  options?: Parameters<typeof client.v1.users.me.workspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/me/workspaces', keyArgs] as const
}

export function useGetV1UsersMeWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.me.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersMeWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersMeWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.me.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersMeWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.me.workspaces.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.me.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1WhoamiKey() {
  return ['v1', '/v1/whoami'] as const
}

export function useGetV1Whoami<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Whoami<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.whoami.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.whoami.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WhoamiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.whoami.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.whoami.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BillingBudgetKey() {
  return ['v1', '/v1/billing/budget'] as const
}

export function useGetV1BillingBudget<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.budget.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.budget.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.budget.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1BillingBudgetKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.billing.budget.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.budget.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingBudget<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.budget.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.billing.budget.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.budget.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1BillingBudgetKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.billing.budget.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.budget.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BillingSubscriptionKey() {
  return ['v1', '/v1/billing/subscription'] as const
}

export function useGetV1BillingSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingSubscriptionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BillingSubscription<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscription.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.billing.subscription.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BillingSubscriptionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.subscription.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.billing.subscription.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminUsageQueryKey() {
  return ['v1', '/v1/admin/usage/query', 'POST'] as const
}

export function usePostV1AdminUsageQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.usage.query.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.admin.usage.query.post>[0]
      options?: Parameters<typeof client.v1.admin.usage.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUsageQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.usage.query.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.admin.usage.query.post>[0]
        options?: Parameters<typeof client.v1.admin.usage.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.admin.usage.query.post>[0]
            options?: Parameters<typeof client.v1.admin.usage.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin.usage.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminSpendingLimitsKey(
  options?: Parameters<(typeof client.v1.admin)['spending-limits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits', keyArgs] as const
}

export function useGetV1AdminSpendingLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['spending-limits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spending-limits'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminSpendingLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['spending-limits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spending-limits'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminSpendingLimitsKey() {
  return ['v1', '/v1/admin/spending-limits', 'POST'] as const
}

export function usePostV1AdminSpendingLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminSpendingLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[0]
        options?: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[0]
            options?: Parameters<(typeof client.v1.admin)['spending-limits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['spending-limits'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminSpendingLimitsAppliedKey(
  options: Parameters<(typeof client.v1.admin)['spending-limits']['applied']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits/applied', keyArgs] as const
}

export function useGetV1AdminSpendingLimitsApplied<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.admin)['spending-limits']['applied']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsAppliedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spending-limits'].applied.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminSpendingLimitsApplied<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1.admin)['spending-limits']['applied']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsAppliedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spending-limits']['applied']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spending-limits'].applied.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminSpendingLimitsLimitIdKey(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
) {
  return ['v1', '/v1/admin/spending-limits/{limit_id}', params] as const
}

export function useGetV1AdminSpendingLimitsLimitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsLimitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spending-limits'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminSpendingLimitsLimitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsLimitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spending-limits'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AdminSpendingLimitsLimitIdKey() {
  return ['v1', '/v1/admin/spending-limits/{limit_id}', 'DELETE'] as const
}

export function useDeleteV1AdminSpendingLimitsLimitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminSpendingLimitsLimitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.admin)['spending-limits']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['spending-limits'](params).delete(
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

export function getPatchV1AdminSpendingLimitsLimitIdKey() {
  return ['v1', '/v1/admin/spending-limits/{limit_id}', 'PATCH'] as const
}

export function usePatchV1AdminSpendingLimitsLimitId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AdminSpendingLimitsLimitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.admin)['spending-limits']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['spending-limits'](params).patch(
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

export function getGetV1AdminSpendingLimitsLimitIdApiKeysKey(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits/{limit_id}/api-keys', params, keyArgs] as const
}

export function useGetV1AdminSpendingLimitsLimitIdApiKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsLimitIdApiKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['spending-limits'](params)['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminSpendingLimitsLimitIdApiKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsLimitIdApiKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['api-keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['spending-limits'](params)['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminSpendingLimitsLimitIdUsersKey(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/spending-limits/{limit_id}/users', params, keyArgs] as const
}

export function useGetV1AdminSpendingLimitsLimitIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsLimitIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['spending-limits'](params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminSpendingLimitsLimitIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['spending-limits']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminSpendingLimitsLimitIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['spending-limits']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['spending-limits'](params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminUsersKey(options?: Parameters<typeof client.v1.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/users', keyArgs] as const
}

export function useGetV1AdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.admin.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminUsersKey() {
  return ['v1', '/v1/admin/users', 'POST'] as const
}

export function usePostV1AdminUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.admin.users.post>[0]
      options?: Parameters<typeof client.v1.admin.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.admin.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.admin.users.post>[0]
        options?: Parameters<typeof client.v1.admin.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.admin.users.post>[0]
            options?: Parameters<typeof client.v1.admin.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminUsersInviteKey() {
  return ['v1', '/v1/admin/users-invite'] as const
}

export function useGetV1AdminUsersInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['users-invite']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminUsersInviteKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['users-invite'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUsersInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['users-invite']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminUsersInviteKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['users-invite'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminUsersInviteKey() {
  return ['v1', '/v1/admin/users-invite', 'POST'] as const
}

export function usePostV1AdminUsersInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.admin)['users-invite']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['users-invite']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUsersInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['users-invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.admin)['users-invite']['post']>[0]
        options?: Parameters<(typeof client.v1.admin)['users-invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.admin)['users-invite']['post']>[0]
            options?: Parameters<(typeof client.v1.admin)['users-invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['users-invite'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AdminUsersInviteInviteUuidKey() {
  return ['v1', '/v1/admin/users-invite/{invite_uuid}', 'DELETE'] as const
}

export function useDeleteV1AdminUsersInviteInviteUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['users-invite']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminUsersInviteInviteUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.admin)['users-invite']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['users-invite'](params).delete(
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

export function getGetV1AdminUsersUserIdKey(params: Parameters<typeof client.v1.admin.users>[0]) {
  return ['v1', '/v1/admin/users/{user_id}', params] as const
}

export function useGetV1AdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AdminUsersUserIdKey() {
  return ['v1', '/v1/admin/users/{user_id}', 'DELETE'] as const
}

export function useDeleteV1AdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AdminUsersUserIdKey() {
  return ['v1', '/v1/admin/users/{user_id}', 'PATCH'] as const
}

export function usePatchV1AdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AdminUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AdminUsersUserIdDeactivateKey() {
  return ['v1', '/v1/admin/users/{user_id}/deactivate', 'POST'] as const
}

export function usePostV1AdminUsersUserIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUsersUserIdDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin.users>['deactivate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin
          .users(params)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AdminUsersUserIdReactivateKey() {
  return ['v1', '/v1/admin/users/{user_id}/reactivate', 'POST'] as const
}

export function usePostV1AdminUsersUserIdReactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUsersUserIdReactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin.users>['reactivate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin
          .users(params)
          .reactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminUsersUserIdWorkspacesKey(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/users/{user_id}/workspaces', params, keyArgs] as const
}

export function useGetV1AdminUsersUserIdWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsersUserIdWorkspacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.users(params).workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUsersUserIdWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsersUserIdWorkspacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.users>['workspaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.users(params).workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminRolesKey() {
  return ['v1', '/v1/admin/roles'] as const
}

export function useGetV1AdminRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.admin.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminWorkspacesKey(
  options?: Parameters<typeof client.v1.admin.workspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/workspaces', keyArgs] as const
}

export function useGetV1AdminWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminWorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminWorkspacesKey() {
  return ['v1', '/v1/admin/workspaces', 'POST'] as const
}

export function usePostV1AdminWorkspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.workspaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.admin.workspaces.post>[0]
      options?: Parameters<typeof client.v1.admin.workspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.admin.workspaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.admin.workspaces.post>[0]
        options?: Parameters<typeof client.v1.admin.workspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.admin.workspaces.post>[0]
            options?: Parameters<typeof client.v1.admin.workspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin.workspaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AdminWorkspacesWorkspaceUuidKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}', 'DELETE'] as const
}

export function useDeleteV1AdminWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminWorkspacesWorkspaceUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin
          .workspaces(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AdminWorkspacesWorkspaceUuidKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}', 'PATCH'] as const
}

export function usePatchV1AdminWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AdminWorkspacesWorkspaceUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin
          .workspaces(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminWorkspacesWorkspaceUuidUsersKey(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/users', params, keyArgs] as const
}

export function useGetV1AdminWorkspacesWorkspaceUuidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminWorkspacesWorkspaceUuidUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.workspaces(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminWorkspacesWorkspaceUuidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminWorkspacesWorkspaceUuidUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.workspaces(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AdminWorkspacesWorkspaceUuidUsersKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/users', 'PATCH'] as const
}

export function usePatchV1AdminWorkspacesWorkspaceUuidUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AdminWorkspacesWorkspaceUuidUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['users']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin
          .workspaces(params)
          .users.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AdminWorkspacesWorkspaceUuidAddUsersKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/add-users', 'POST'] as const
}

export function usePostV1AdminWorkspacesWorkspaceUuidAddUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminWorkspacesWorkspaceUuidAddUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.admin.workspaces>['add-users']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin
          .workspaces(params)
          ['add-users'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsersKey() {
  return ['v1', '/v1/admin/workspaces/{workspace_uuid}/remove-users', 'DELETE'] as const
}

export function useDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminWorkspacesWorkspaceUuidRemoveUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']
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
              ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.admin.workspaces>['remove-users']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin
          .workspaces(params)
          ['remove-users'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminRateLimitKey() {
  return ['v1', '/v1/admin/rate-limit'] as const
}

export function useGetV1AdminRateLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['rate-limit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminRateLimitKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['rate-limit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminRateLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['rate-limit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminRateLimitKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['rate-limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['rate-limit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminSpendLimitKey() {
  return ['v1', '/v1/admin/spend-limit'] as const
}

export function useGetV1AdminSpendLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['spend-limit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminSpendLimitKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spend-limit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminSpendLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['spend-limit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AdminSpendLimitKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['spend-limit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminSpendLimitKey() {
  return ['v1', '/v1/admin/spend-limit', 'POST'] as const
}

export function usePostV1AdminSpendLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminSpendLimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['spend-limit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[0]
        options?: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[0]
            options?: Parameters<(typeof client.v1.admin)['spend-limit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['spend-limit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminUsageKey(options?: Parameters<typeof client.v1.admin.usage.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/usage', keyArgs] as const
}

export function useGetV1AdminUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.admin.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUsageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.admin.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminAuditLogsKey(
  options?: Parameters<(typeof client.v1.admin)['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/audit-logs', keyArgs] as const
}

export function useGetV1AdminAuditLogs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['audit-logs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAuditLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['audit-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminAuditLogs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['audit-logs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAuditLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['audit-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminUserGroupsKey(
  options?: Parameters<(typeof client.v1.admin)['user-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/user-groups', keyArgs] as const
}

export function useGetV1AdminUserGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['user-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['user-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUserGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['user-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['user-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminUserGroupsKey() {
  return ['v1', '/v1/admin/user-groups', 'POST'] as const
}

export function usePostV1AdminUserGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.admin)['user-groups']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['user-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUserGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.admin)['user-groups']['post']>[0]
        options?: Parameters<(typeof client.v1.admin)['user-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.admin)['user-groups']['post']>[0]
            options?: Parameters<(typeof client.v1.admin)['user-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AdminUserGroupsProvisionWorkspaceKey() {
  return ['v1', '/v1/admin/user-groups/provision-workspace', 'POST'] as const
}

export function usePostV1AdminUserGroupsProvisionWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>[0]
      options?: Parameters<
        (typeof client.v1.admin)['user-groups']['provision-workspace']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUserGroupsProvisionWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.admin)['user-groups']['provision-workspace']['post']>[0]
        options?: Parameters<
          (typeof client.v1.admin)['user-groups']['provision-workspace']['post']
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
              (typeof client.v1.admin)['user-groups']['provision-workspace']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.admin)['user-groups']['provision-workspace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups']['provision-workspace'].post(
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

export function getGetV1AdminUserGroupsGroupUuidKey(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
) {
  return ['v1', '/v1/admin/user-groups/{group_uuid}', params] as const
}

export function useGetV1AdminUserGroupsGroupUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsGroupUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['user-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUserGroupsGroupUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsGroupUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['user-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AdminUserGroupsGroupUuidKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}', 'DELETE'] as const
}

export function useDeleteV1AdminUserGroupsGroupUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminUserGroupsGroupUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params).delete(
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

export function getPatchV1AdminUserGroupsGroupUuidKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}', 'PATCH'] as const
}

export function usePatchV1AdminUserGroupsGroupUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AdminUserGroupsGroupUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params).patch(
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

export function getGetV1AdminUserGroupsGroupUuidMembersKey(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/user-groups/{group_uuid}/members', params, keyArgs] as const
}

export function useGetV1AdminUserGroupsGroupUuidMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsGroupUuidMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['user-groups'](params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUserGroupsGroupUuidMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsGroupUuidMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['user-groups'](params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminUserGroupsGroupUuidMembersKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/members', 'POST'] as const
}

export function usePostV1AdminUserGroupsGroupUuidMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUserGroupsGroupUuidMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']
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
              ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.admin)['user-groups']>['members']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params).members.post(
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

export function getDeleteV1AdminUserGroupsGroupUuidMembersKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/members', 'DELETE'] as const
}

export function useDeleteV1AdminUserGroupsGroupUuidMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminUserGroupsGroupUuidMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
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
              ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.admin)['user-groups']>['members']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params).members.delete(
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

export function getGetV1AdminUserGroupsGroupUuidWorkspacesKey(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces', params, keyArgs] as const
}

export function useGetV1AdminUserGroupsGroupUuidWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsGroupUuidWorkspacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['user-groups'](params).workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminUserGroupsGroupUuidWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminUserGroupsGroupUuidWorkspacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin['user-groups'](params).workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminUserGroupsGroupUuidWorkspacesKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces', 'POST'] as const
}

export function usePostV1AdminUserGroupsGroupUuidWorkspaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminUserGroupsGroupUuidWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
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
              ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params).workspaces.post(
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

export function getDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces/{workspace_uuid}', 'DELETE'] as const
}

export function useDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['delete']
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
                ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params)
          .workspaces(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/workspaces/{workspace_uuid}', 'PATCH'] as const
}

export function usePatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  params2: Parameters<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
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
              ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['workspaces']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params)
          .workspaces(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AdminUserGroupsGroupUuidOrganizationRoleKey() {
  return ['v1', '/v1/admin/user-groups/{group_uuid}/organization-role', 'PATCH'] as const
}

export function usePatchV1AdminUserGroupsGroupUuidOrganizationRole<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['user-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AdminUserGroupsGroupUuidOrganizationRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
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
              ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.admin)['user-groups']>['organization-role']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['user-groups'](params)[
          'organization-role'
        ].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminApiKeysKey(
  options?: Parameters<(typeof client.v1.admin)['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/api-keys', keyArgs] as const
}

export function useGetV1AdminApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['api-keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.admin)['api-keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AdminApiKeysKey() {
  return ['v1', '/v1/admin/api-keys', 'POST'] as const
}

export function usePostV1AdminApiKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.admin)['api-keys']['post']>[0]
      options?: Parameters<(typeof client.v1.admin)['api-keys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.admin)['api-keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.admin)['api-keys']['post']>[0]
        options?: Parameters<(typeof client.v1.admin)['api-keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.admin)['api-keys']['post']>[0]
            options?: Parameters<(typeof client.v1.admin)['api-keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['api-keys'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AdminApiKeysKeyIdKey() {
  return ['v1', '/v1/admin/api-keys/{key_id}', 'DELETE'] as const
}

export function useDeleteV1AdminApiKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.admin)['api-keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AdminApiKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.admin)['api-keys']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin['api-keys'](params).delete(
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

export function getPostV1AdminScimSyncKey() {
  return ['v1', '/v1/admin/scim/sync', 'POST'] as const
}

export function usePostV1AdminScimSync<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.admin.scim.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.admin.scim.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.admin.scim.sync.post>[0]
      options?: Parameters<typeof client.v1.admin.scim.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AdminScimSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.admin.scim.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.admin.scim.sync.post>[0]
        options?: Parameters<typeof client.v1.admin.scim.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.admin.scim.sync.post>[0]
            options?: Parameters<typeof client.v1.admin.scim.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.admin.scim.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AdminScimSyncRunIdKey(
  params: Parameters<typeof client.v1.admin.scim.sync>[0],
) {
  return ['v1', '/v1/admin/scim/sync/{run_id}', params] as const
}

export function useGetV1AdminScimSyncRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.scim.sync>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.scim.sync>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminScimSyncRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.scim.sync(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminScimSyncRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin.scim.sync>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.admin.scim.sync>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminScimSyncRunIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.admin.scim.sync>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.admin.scim.sync(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminAnalyticsVibeWorkUsageByUserStatsKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/work/usage/by_user_stats', keyArgs] as const
}

export function useGetV1AdminAnalyticsVibeWorkUsageByUserStats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeWorkUsageByUserStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.work.usage.by_user_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminAnalyticsVibeWorkUsageByUserStats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeWorkUsageByUserStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_user_stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.work.usage.by_user_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminAnalyticsVibeWorkUsageByAgentStatsKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/work/usage/by_agent_stats', keyArgs] as const
}

export function useGetV1AdminAnalyticsVibeWorkUsageByAgentStats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeWorkUsageByAgentStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminAnalyticsVibeWorkUsageByAgentStats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeWorkUsageByAgentStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.work.usage.by_agent_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminAnalyticsVibeWorkUsageByTimeStatsKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/work/usage/by_time_stats', keyArgs] as const
}

export function useGetV1AdminAnalyticsVibeWorkUsageByTimeStats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeWorkUsageByTimeStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.work.usage.by_time_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminAnalyticsVibeWorkUsageByTimeStats<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeWorkUsageByTimeStatsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.work.usage.by_time_stats.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.work.usage.by_time_stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminAnalyticsVibeCodeUsageByWorkspaceKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/code/usage/by_workspace', keyArgs] as const
}

export function useGetV1AdminAnalyticsVibeCodeUsageByWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeCodeUsageByWorkspaceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.code.usage.by_workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminAnalyticsVibeCodeUsageByWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeCodeUsageByWorkspaceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_workspace.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.code.usage.by_workspace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AdminAnalyticsVibeCodeUsageByOrganizationKey(
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/analytics/vibe/code/usage/by_organization', keyArgs] as const
}

export function useGetV1AdminAnalyticsVibeCodeUsageByOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeCodeUsageByOrganizationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.code.usage.by_organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AdminAnalyticsVibeCodeUsageByOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AdminAnalyticsVibeCodeUsageByOrganizationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.admin.analytics.vibe.code.usage.by_organization.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.admin.analytics.vibe.code.usage.by_organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
