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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1LexiconsLexiconNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.lexicons>[0]>,
) {
  return ['v1', '/v1/lexicons/{LexiconName}', toValue(params)] as const
}

export function getV1LexiconsLexiconNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.lexicons>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.lexicons>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LexiconsLexiconNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .lexicons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1LexiconsLexiconName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.lexicons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LexiconsLexiconNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.lexicons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LexiconsLexiconNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .lexicons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1LexiconsLexiconNameMutationKey() {
  return ['v1', '/v1/lexicons/{LexiconName}', 'PUT'] as const
}

export function getPutV1LexiconsLexiconNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.lexicons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.lexicons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.lexicons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1LexiconsLexiconNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.lexicons(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1LexiconsLexiconName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.lexicons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.lexicons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.lexicons>['put']>[1]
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
  const mutationDefaults = getPutV1LexiconsLexiconNameMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1LexiconsLexiconNameMutationKey() {
  return ['v1', '/v1/lexicons/{LexiconName}', 'DELETE'] as const
}

export function getDeleteV1LexiconsLexiconNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.lexicons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.lexicons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.lexicons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LexiconsLexiconNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.lexicons(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1LexiconsLexiconName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.lexicons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.lexicons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.lexicons>['delete']>[1]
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
  const mutationDefaults = getDeleteV1LexiconsLexiconNameMutationOptions<TError, TOnMutateResult>(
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

export function getV1VoicesQueryKey(options?: Parameters<typeof client.v1.voices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/voices', keyArgs] as const
}

export function getV1VoicesQueryOptions(options?: Parameters<typeof client.v1.voices.get>[0]) {
  return {
    queryKey: getV1VoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.voices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Voices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
          ReturnType<typeof getV1VoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.voices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1VoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.voices.get({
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

export function getV1SynthesisTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.synthesisTasks>[0]>,
) {
  return ['v1', '/v1/synthesisTasks/{TaskId}', toValue(params)] as const
}

export function getV1SynthesisTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.synthesisTasks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.synthesisTasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SynthesisTasksTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .synthesisTasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SynthesisTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.synthesisTasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SynthesisTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.synthesisTasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SynthesisTasksTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .synthesisTasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LexiconsQueryKey(options?: Parameters<typeof client.v1.lexicons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/lexicons', keyArgs] as const
}

export function getV1LexiconsQueryOptions(options?: Parameters<typeof client.v1.lexicons.get>[0]) {
  return {
    queryKey: getV1LexiconsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.lexicons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Lexicons<
  TData = Extract<Awaited<ReturnType<typeof client.v1.lexicons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.lexicons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.lexicons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.lexicons.get>>, { error: null }>['data'],
          ReturnType<typeof getV1LexiconsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.lexicons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1LexiconsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.lexicons.get({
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

export function getV1SynthesisTasksQueryKey(
  options?: Parameters<typeof client.v1.synthesisTasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/synthesisTasks', keyArgs] as const
}

export function getV1SynthesisTasksQueryOptions(
  options?: Parameters<typeof client.v1.synthesisTasks.get>[0],
) {
  return {
    queryKey: getV1SynthesisTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.synthesisTasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SynthesisTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SynthesisTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.synthesisTasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SynthesisTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.synthesisTasks.get({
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

export function getPostV1SynthesisTasksMutationKey() {
  return ['v1', '/v1/synthesisTasks', 'POST'] as const
}

export function getPostV1SynthesisTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.synthesisTasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.synthesisTasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.synthesisTasks.post>[0]
      options?: Parameters<typeof client.v1.synthesisTasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SynthesisTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.synthesisTasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SynthesisTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.synthesisTasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.synthesisTasks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.synthesisTasks.post>[0]
            options?: Parameters<typeof client.v1.synthesisTasks.post>[1]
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
  const mutationDefaults = getPostV1SynthesisTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SpeechMutationKey() {
  return ['v1', '/v1/speech', 'POST'] as const
}

export function getPostV1SpeechMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.speech.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.speech.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.speech.post>[0]
      options?: Parameters<typeof client.v1.speech.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SpeechMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.speech.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Speech<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.speech.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.speech.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.speech.post>[0]
            options?: Parameters<typeof client.v1.speech.post>[1]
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
  const mutationDefaults = getPostV1SpeechMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
