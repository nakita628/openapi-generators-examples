import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccessPreviewKey() {
  return ['access-preview'] as const
}

export function getAccessPreviewAnalyzerArnKey() {
  return ['access-preview#analyzerArn'] as const
}

export function getAnalyzedResourceKey() {
  return ['analyzed-resource'] as const
}

export function getAnalyzedResourceAnalyzerArnResourceArnKey() {
  return ['analyzed-resource#analyzerArn&resourceArn'] as const
}

export function getAnalyzerKey() {
  return ['analyzer'] as const
}

export function getArchiveRuleKey() {
  return ['archive-rule'] as const
}

export function getFindingKey() {
  return ['finding'] as const
}

export function getPolicyKey() {
  return ['policy'] as const
}

export function getResourceKey() {
  return ['resource'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutArchiveRuleKey() {
  return ['archive-rule', '/archive-rule', 'PUT'] as const
}

export function usePutArchiveRule<
  TError = Exclude<Awaited<ReturnType<(typeof client)['archive-rule']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['archive-rule']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['archive-rule']['put']>[0]
      options?: Parameters<(typeof client)['archive-rule']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutArchiveRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['archive-rule']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['archive-rule']['put']>[0]
        options?: Parameters<(typeof client)['archive-rule']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['archive-rule']['put']>[0]
            options?: Parameters<(typeof client)['archive-rule']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['archive-rule'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPolicyGenerationJobIdKey(
  params: Parameters<typeof client.policy.generation>[0],
  options?: Parameters<ReturnType<typeof client.policy.generation>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policy', '/policy/generation/{jobId}', params, keyArgs] as const
}

export function useGetPolicyGenerationJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policy.generation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policy.generation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyGenerationJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policy.generation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPolicyGenerationJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policy.generation>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.policy.generation>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyGenerationJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy.generation>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policy.generation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPolicyGenerationJobIdKey() {
  return ['policy', '/policy/generation/{jobId}', 'PUT'] as const
}

export function usePutPolicyGenerationJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policy.generation>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.policy.generation>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy.generation>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policy.generation>['put']>[0]
        options?: Parameters<ReturnType<typeof client.policy.generation>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPolicyGenerationJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.policy.generation>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.policy.generation>['put']>[0]
        options?: Parameters<ReturnType<typeof client.policy.generation>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.policy.generation>['put']>[0]
            options?: Parameters<ReturnType<typeof client.policy.generation>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.policy.generation(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccessPreviewKey() {
  return ['access-preview', '/access-preview', 'PUT'] as const
}

export function usePutAccessPreview<
  TError = Exclude<Awaited<ReturnType<(typeof client)['access-preview']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['access-preview']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['access-preview']['put']>[0]
      options?: Parameters<(typeof client)['access-preview']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccessPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['access-preview']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['access-preview']['put']>[0]
        options?: Parameters<(typeof client)['access-preview']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['access-preview']['put']>[0]
            options?: Parameters<(typeof client)['access-preview']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['access-preview'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyzerKey(options?: Parameters<typeof client.analyzer.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyzer', '/analyzer', keyArgs] as const
}

export function useGetAnalyzer<
  TError = Exclude<Awaited<ReturnType<typeof client.analyzer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analyzer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analyzer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.analyzer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analyzer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyzer<
  TError = Exclude<Awaited<ReturnType<typeof client.analyzer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.analyzer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.analyzer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.analyzer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analyzer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnalyzerKey() {
  return ['analyzer', '/analyzer', 'PUT'] as const
}

export function usePutAnalyzer<
  TError = Exclude<Awaited<ReturnType<typeof client.analyzer.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.analyzer.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.analyzer.put>[0]
      options?: Parameters<typeof client.analyzer.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnalyzerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.analyzer.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.analyzer.put>[0]
        options?: Parameters<typeof client.analyzer.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.analyzer.put>[0]
            options?: Parameters<typeof client.analyzer.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.analyzer.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyzerAnalyzerNameArchiveRuleKey(
  params: Parameters<typeof client.analyzer>[0],
  options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule', params, keyArgs] as const
}

export function useGetAnalyzerAnalyzerNameArchiveRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerAnalyzerNameArchiveRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analyzer(params)['archive-rule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyzerAnalyzerNameArchiveRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerAnalyzerNameArchiveRuleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analyzer(params)['archive-rule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnalyzerAnalyzerNameArchiveRuleKey() {
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule', 'PUT'] as const
}

export function usePutAnalyzerAnalyzerNameArchiveRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnalyzerAnalyzerNameArchiveRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[0]
            options?: Parameters<ReturnType<typeof client.analyzer>['archive-rule']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .analyzer(params)
          ['archive-rule'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyzerAnalyzerNameKey(params: Parameters<typeof client.analyzer>[0]) {
  return ['analyzer', '/analyzer/{analyzerName}', params] as const
}

export function useGetAnalyzerAnalyzerName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.analyzer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analyzer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerAnalyzerNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analyzer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyzerAnalyzerName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.analyzer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.analyzer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerAnalyzerNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.analyzer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAnalyzerAnalyzerNameKey() {
  return ['analyzer', '/analyzer/{analyzerName}', 'DELETE'] as const
}

export function useDeleteAnalyzerAnalyzerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analyzer>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.analyzer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.analyzer>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAnalyzerAnalyzerNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.analyzer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.analyzer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.analyzer>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.analyzer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.analyzer>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.analyzer(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyzerAnalyzerNameArchiveRuleRuleNameKey(
  params: Parameters<typeof client.analyzer>[0],
  params2: Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0],
) {
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule/{ruleName}', params, params2] as const
}

export function useGetAnalyzerAnalyzerNameArchiveRuleRuleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  params2: Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerAnalyzerNameArchiveRuleRuleNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .analyzer(params)
          ['archive-rule'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyzerAnalyzerNameArchiveRuleRuleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  params2: Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzerAnalyzerNameArchiveRuleRuleNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .analyzer(params)
          ['archive-rule'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnalyzerAnalyzerNameArchiveRuleRuleNameKey() {
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule/{ruleName}', 'PUT'] as const
}

export function usePutAnalyzerAnalyzerNameArchiveRuleRuleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  params2: Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnalyzerAnalyzerNameArchiveRuleRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']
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
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .analyzer(params)
          ['archive-rule'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAnalyzerAnalyzerNameArchiveRuleRuleNameKey() {
  return ['analyzer', '/analyzer/{analyzerName}/archive-rule/{ruleName}', 'DELETE'] as const
}

export function useDeleteAnalyzerAnalyzerNameArchiveRuleRuleName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.analyzer>[0],
  params2: Parameters<ReturnType<typeof client.analyzer>['archive-rule']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAnalyzerAnalyzerNameArchiveRuleRuleNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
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
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.analyzer>['archive-rule']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .analyzer(params)
          ['archive-rule'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnalyzedResourceAnalyzerArnResourceArnKey(
  options: Parameters<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'analyzed-resource#analyzerArn&resourceArn',
    '/analyzed-resource#analyzerArn&resourceArn',
    keyArgs,
  ] as const
}

export function useGetAnalyzedResourceAnalyzerArnResourceArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzedResourceAnalyzerArnResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['analyzed-resource#analyzerArn&resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnalyzedResourceAnalyzerArnResourceArn<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnalyzedResourceAnalyzerArnResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['analyzed-resource#analyzerArn&resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['analyzed-resource#analyzerArn&resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccessPreviewAccessPreviewIdKey() {
  return ['access-preview', '/access-preview/{accessPreviewId}', 'POST'] as const
}

export function usePostAccessPreviewAccessPreviewId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['access-preview']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['access-preview']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['access-preview']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccessPreviewAccessPreviewIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['access-preview']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['access-preview']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['access-preview'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccessPreviewAnalyzerArnKey(
  options: Parameters<(typeof client)['access-preview#analyzerArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['access-preview#analyzerArn', '/access-preview#analyzerArn', keyArgs] as const
}

export function useGetAccessPreviewAnalyzerArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['access-preview#analyzerArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessPreviewAnalyzerArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['access-preview#analyzerArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccessPreviewAnalyzerArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['access-preview#analyzerArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccessPreviewAnalyzerArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['access-preview#analyzerArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['access-preview#analyzerArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnalyzedResourceKey() {
  return ['analyzed-resource', '/analyzed-resource', 'POST'] as const
}

export function usePostAnalyzedResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['analyzed-resource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['analyzed-resource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['analyzed-resource']['post']>[0]
      options?: Parameters<(typeof client)['analyzed-resource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnalyzedResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['analyzed-resource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['analyzed-resource']['post']>[0]
        options?: Parameters<(typeof client)['analyzed-resource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['analyzed-resource']['post']>[0]
            options?: Parameters<(typeof client)['analyzed-resource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['analyzed-resource'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutFindingKey() {
  return ['finding', '/finding', 'PUT'] as const
}

export function usePutFinding<
  TError = Exclude<Awaited<ReturnType<typeof client.finding.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.finding.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.finding.put>[0]
      options?: Parameters<typeof client.finding.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFindingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.finding.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.finding.put>[0]
        options?: Parameters<typeof client.finding.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.finding.put>[0]
            options?: Parameters<typeof client.finding.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.finding.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFindingKey() {
  return ['finding', '/finding', 'POST'] as const
}

export function usePostFinding<
  TError = Exclude<Awaited<ReturnType<typeof client.finding.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.finding.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.finding.post>[0]
      options?: Parameters<typeof client.finding.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFindingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.finding.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.finding.post>[0]
        options?: Parameters<typeof client.finding.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.finding.post>[0]
            options?: Parameters<typeof client.finding.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.finding.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPolicyGenerationKey(
  options?: Parameters<typeof client.policy.generation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policy', '/policy/generation', keyArgs] as const
}

export function useGetPolicyGeneration<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.generation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.policy.generation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.policy.generation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyGenerationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.policy.generation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policy.generation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPolicyGeneration<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.generation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.policy.generation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.policy.generation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPolicyGenerationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.policy.generation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.policy.generation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPolicyGenerationKey() {
  return ['policy', '/policy/generation', 'PUT'] as const
}

export function usePutPolicyGeneration<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.generation.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.policy.generation.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.policy.generation.put>[0]
      options?: Parameters<typeof client.policy.generation.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPolicyGenerationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.policy.generation.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.policy.generation.put>[0]
        options?: Parameters<typeof client.policy.generation.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.policy.generation.put>[0]
            options?: Parameters<typeof client.policy.generation.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.policy.generation.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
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

export function getPostResourceScanKey() {
  return ['resource', '/resource/scan', 'POST'] as const
}

export function usePostResourceScan<
  TError = Exclude<Awaited<ReturnType<typeof client.resource.scan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.resource.scan.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resource.scan.post>[0]
      options?: Parameters<typeof client.resource.scan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResourceScanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.resource.scan.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resource.scan.post>[0]
        options?: Parameters<typeof client.resource.scan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resource.scan.post>[0]
            options?: Parameters<typeof client.resource.scan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resource.scan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPolicyValidationKey() {
  return ['policy', '/policy/validation', 'POST'] as const
}

export function usePostPolicyValidation<
  TError = Exclude<Awaited<ReturnType<typeof client.policy.validation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.policy.validation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.policy.validation.post>[0]
      options?: Parameters<typeof client.policy.validation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPolicyValidationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.policy.validation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.policy.validation.post>[0]
        options?: Parameters<typeof client.policy.validation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.policy.validation.post>[0]
            options?: Parameters<typeof client.policy.validation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.policy.validation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
