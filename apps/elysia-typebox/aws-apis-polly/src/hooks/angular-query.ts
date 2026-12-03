import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1LexiconsLexiconNameQueryKey(params: Parameters<typeof client.v1.lexicons>[0]) {
  return ['v1', '/v1/lexicons/{LexiconName}', params] as const
}

export function getV1LexiconsLexiconNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.lexicons>[0],
  options?: Parameters<ReturnType<typeof client.v1.lexicons>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LexiconsLexiconNameQueryKey>
  >({
    queryKey: getV1LexiconsLexiconNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .lexicons(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1LexiconsLexiconName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.lexicons>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LexiconsLexiconNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.lexicons>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1LexiconsLexiconNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.v1.lexicons>[0]) {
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
      const { data, error } = await client.v1.lexicons(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1LexiconsLexiconName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.lexicons>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1LexiconsLexiconNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.v1.lexicons>[0]) {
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
      const { data, error } = await client.v1.lexicons(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1LexiconsLexiconName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.lexicons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.lexicons>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1LexiconsLexiconNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1VoicesQueryKey(options?: Parameters<typeof client.v1.voices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/voices', keyArgs] as const
}

export function getV1VoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.voices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1VoicesQueryKey>
  >({
    queryKey: getV1VoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.voices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Voices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.voices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.voices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1VoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.voices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1VoicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getV1SynthesisTasksTaskIdQueryKey(
  params: Parameters<typeof client.v1.synthesisTasks>[0],
) {
  return ['v1', '/v1/synthesisTasks/{TaskId}', params] as const
}

export function getV1SynthesisTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.synthesisTasks>[0],
  options?: Parameters<ReturnType<typeof client.v1.synthesisTasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SynthesisTasksTaskIdQueryKey>
  >({
    queryKey: getV1SynthesisTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .synthesisTasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SynthesisTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.synthesisTasks>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.synthesisTasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SynthesisTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.synthesisTasks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SynthesisTasksTaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1LexiconsQueryKey(options?: Parameters<typeof client.v1.lexicons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/lexicons', keyArgs] as const
}

export function getV1LexiconsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.lexicons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.lexicons.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.lexicons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.lexicons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LexiconsQueryKey>
  >({
    queryKey: getV1LexiconsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.lexicons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Lexicons<
  TData = Extract<Awaited<ReturnType<typeof client.v1.lexicons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.lexicons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.lexicons.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LexiconsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.lexicons.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1LexiconsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getV1SynthesisTasksQueryKey(
  options?: Parameters<typeof client.v1.synthesisTasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/synthesisTasks', keyArgs] as const
}

export function getV1SynthesisTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.synthesisTasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SynthesisTasksQueryKey>
  >({
    queryKey: getV1SynthesisTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.synthesisTasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SynthesisTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.synthesisTasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SynthesisTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.synthesisTasks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SynthesisTasksQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostV1SynthesisTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.synthesisTasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.synthesisTasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.synthesisTasks.post>[0]
          options?: Parameters<typeof client.v1.synthesisTasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1SynthesisTasksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostV1Speech<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.speech.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.speech.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.speech.post>[0]
          options?: Parameters<typeof client.v1.speech.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1SpeechMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
