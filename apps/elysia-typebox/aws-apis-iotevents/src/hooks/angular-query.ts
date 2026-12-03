import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAlarmModelsKey() {
  return ['alarm-models'] as const
}

export function getAnalysisKey() {
  return ['analysis'] as const
}

export function getDetectorModelsKey() {
  return ['detector-models'] as const
}

export function getInputRoutingsKey() {
  return ['input-routings'] as const
}

export function getInputsKey() {
  return ['inputs'] as const
}

export function getLoggingKey() {
  return ['logging'] as const
}

export function getTagsResourceArnKey() {
  return ['tags#resourceArn'] as const
}

export function getTagsResourceArnTagKeysKey() {
  return ['tags#resourceArn&tagKeys'] as const
}

export function getAlarmModelsQueryKey(
  options?: Parameters<(typeof client)['alarm-models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarm-models', '/alarm-models', keyArgs] as const
}

export function getAlarmModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['alarm-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['alarm-models']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['alarm-models']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['alarm-models']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlarmModelsQueryKey>
  >({
    queryKey: getAlarmModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['alarm-models'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAlarmModels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['alarm-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['alarm-models']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['alarm-models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlarmModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['alarm-models']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAlarmModelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAlarmModelsMutationKey() {
  return ['alarm-models', '/alarm-models', 'POST'] as const
}

export function getPostAlarmModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['alarm-models']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['alarm-models']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['alarm-models']['post']>[0]
      options?: Parameters<(typeof client)['alarm-models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlarmModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['alarm-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAlarmModels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['alarm-models']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['alarm-models']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['alarm-models']['post']>[0]
          options?: Parameters<(typeof client)['alarm-models']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAlarmModelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDetectorModelsQueryKey(
  options?: Parameters<(typeof client)['detector-models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector-models', '/detector-models', keyArgs] as const
}

export function getDetectorModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['detector-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['detector-models']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['detector-models']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['detector-models']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorModelsQueryKey>
  >({
    queryKey: getDetectorModelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['detector-models'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDetectorModels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['detector-models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['detector-models']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['detector-models']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['detector-models']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDetectorModelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostDetectorModelsMutationKey() {
  return ['detector-models', '/detector-models', 'POST'] as const
}

export function getPostDetectorModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['detector-models']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['detector-models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['detector-models']['post']>[0]
      options?: Parameters<(typeof client)['detector-models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['detector-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDetectorModels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['detector-models']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['detector-models']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['detector-models']['post']>[0]
          options?: Parameters<(typeof client)['detector-models']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDetectorModelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInputsQueryKey(options?: Parameters<typeof client.inputs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inputs', '/inputs', keyArgs] as const
}

export function getInputsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.get>>['error'], null>,
>(options?: Parameters<typeof client.inputs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInputsQueryKey>
  >({
    queryKey: getInputsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inputs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectInputs<
  TData = Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inputs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInputsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inputs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInputsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostInputsMutationKey() {
  return ['inputs', '/inputs', 'POST'] as const
}

export function getPostInputsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inputs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inputs.post>[0]
      options?: Parameters<typeof client.inputs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inputs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostInputs<
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inputs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.inputs.post>[0]
          options?: Parameters<typeof client.inputs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInputsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAlarmModelsAlarmModelNameQueryKey(
  params: Parameters<(typeof client)['alarm-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['alarm-models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarm-models', '/alarm-models/{alarmModelName}', params, keyArgs] as const
}

export function getAlarmModelsAlarmModelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['alarm-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['alarm-models']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlarmModelsAlarmModelNameQueryKey>
  >({
    queryKey: getAlarmModelsAlarmModelNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['alarm-models'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAlarmModelsAlarmModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['alarm-models']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlarmModelsAlarmModelNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['alarm-models']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlarmModelsAlarmModelNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAlarmModelsAlarmModelNameMutationKey() {
  return ['alarm-models', '/alarm-models/{alarmModelName}', 'POST'] as const
}

export function getPostAlarmModelsAlarmModelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['alarm-models']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['alarm-models']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['alarm-models']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlarmModelsAlarmModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['alarm-models'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAlarmModelsAlarmModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['alarm-models']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['alarm-models']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['alarm-models']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAlarmModelsAlarmModelNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAlarmModelsAlarmModelNameMutationKey() {
  return ['alarm-models', '/alarm-models/{alarmModelName}', 'DELETE'] as const
}

export function getDeleteAlarmModelsAlarmModelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['alarm-models']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['alarm-models']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['alarm-models']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAlarmModelsAlarmModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['alarm-models'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAlarmModelsAlarmModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['alarm-models']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['alarm-models']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['alarm-models']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAlarmModelsAlarmModelNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDetectorModelsDetectorModelNameQueryKey(
  params: Parameters<(typeof client)['detector-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['detector-models']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector-models', '/detector-models/{detectorModelName}', params, keyArgs] as const
}

export function getDetectorModelsDetectorModelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['detector-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['detector-models']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorModelsDetectorModelNameQueryKey>
  >({
    queryKey: getDetectorModelsDetectorModelNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['detector-models'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDetectorModelsDetectorModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['detector-models']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorModelsDetectorModelNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['detector-models']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDetectorModelsDetectorModelNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostDetectorModelsDetectorModelNameMutationKey() {
  return ['detector-models', '/detector-models/{detectorModelName}', 'POST'] as const
}

export function getPostDetectorModelsDetectorModelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['detector-models']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['detector-models']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['detector-models']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorModelsDetectorModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['detector-models'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDetectorModelsDetectorModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['detector-models']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['detector-models']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['detector-models']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDetectorModelsDetectorModelNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteDetectorModelsDetectorModelNameMutationKey() {
  return ['detector-models', '/detector-models/{detectorModelName}', 'DELETE'] as const
}

export function getDeleteDetectorModelsDetectorModelNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['detector-models']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['detector-models']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['detector-models']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDetectorModelsDetectorModelNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['detector-models'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteDetectorModelsDetectorModelName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['detector-models']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['detector-models']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['detector-models']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDetectorModelsDetectorModelNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getInputsInputNameQueryKey(params: Parameters<typeof client.inputs>[0]) {
  return ['inputs', '/inputs/{inputName}', params] as const
}

export function getInputsInputNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inputs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inputs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.inputs>[0],
  options?: Parameters<ReturnType<typeof client.inputs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.inputs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInputsInputNameQueryKey>
  >({
    queryKey: getInputsInputNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inputs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInputsInputName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inputs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inputs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.inputs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inputs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInputsInputNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inputs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInputsInputNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutInputsInputNameMutationKey() {
  return ['inputs', '/inputs/{inputName}', 'PUT'] as const
}

export function getPutInputsInputNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inputs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.inputs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.inputs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.inputs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.inputs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInputsInputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inputs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutInputsInputName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inputs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.inputs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inputs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.inputs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.inputs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutInputsInputNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteInputsInputNameMutationKey() {
  return ['inputs', '/inputs/{inputName}', 'DELETE'] as const
}

export function getDeleteInputsInputNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inputs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.inputs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inputs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.inputs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.inputs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInputsInputNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inputs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteInputsInputName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.inputs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.inputs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inputs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.inputs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.inputs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteInputsInputNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnalysisDetectorModelsAnalysisIdQueryKey(
  params: Parameters<(typeof client.analysis)['detector-models']>[0],
) {
  return ['analysis', '/analysis/detector-models/{analysisId}', params] as const
}

export function getAnalysisDetectorModelsAnalysisIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.analysis)['detector-models']>[0],
  options?: Parameters<ReturnType<(typeof client.analysis)['detector-models']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysisDetectorModelsAnalysisIdQueryKey>
  >({
    queryKey: getAnalysisDetectorModelsAnalysisIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analysis['detector-models'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalysisDetectorModelsAnalysisId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.analysis)['detector-models']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalysisDetectorModelsAnalysisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.analysis)['detector-models']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysisDetectorModelsAnalysisIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getLoggingQueryKey() {
  return ['logging', '/logging'] as const
}

export function getLoggingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logging.get>>['error'], null>,
>(options?: Parameters<typeof client.logging.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoggingQueryKey>
  >({
    queryKey: getLoggingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLogging<
  TData = Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logging.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.logging.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLoggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logging.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLoggingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutLoggingMutationKey() {
  return ['logging', '/logging', 'PUT'] as const
}

export function getPutLoggingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logging.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logging.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.logging.put>[0]
      options?: Parameters<typeof client.logging.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logging.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutLogging<
  TError = Exclude<Awaited<ReturnType<typeof client.logging.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.logging.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.logging.put>[0]
          options?: Parameters<typeof client.logging.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLoggingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnalysisDetectorModelsAnalysisIdResultsQueryKey(
  params: Parameters<(typeof client.analysis)['detector-models']>[0],
  options?: Parameters<
    ReturnType<(typeof client.analysis)['detector-models']>['results']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analysis', '/analysis/detector-models/{analysisId}/results', params, keyArgs] as const
}

export function getAnalysisDetectorModelsAnalysisIdResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.analysis)['detector-models']>[0],
  options?: Parameters<
    ReturnType<(typeof client.analysis)['detector-models']>['results']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['results']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalysisDetectorModelsAnalysisIdResultsQueryKey>
  >({
    queryKey: getAnalysisDetectorModelsAnalysisIdResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analysis['detector-models'](params).results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalysisDetectorModelsAnalysisIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['results']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.analysis)['detector-models']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.analysis)['detector-models']>['results']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalysisDetectorModelsAnalysisIdResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.analysis)['detector-models']>['results']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalysisDetectorModelsAnalysisIdResultsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAlarmModelsAlarmModelNameVersionsQueryKey(
  params: Parameters<(typeof client)['alarm-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['alarm-models']>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarm-models', '/alarm-models/{alarmModelName}/versions', params, keyArgs] as const
}

export function getAlarmModelsAlarmModelNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['alarm-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['alarm-models']>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlarmModelsAlarmModelNameVersionsQueryKey>
  >({
    queryKey: getAlarmModelsAlarmModelNameVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['alarm-models'](params).versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAlarmModelsAlarmModelNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['alarm-models']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['alarm-models']>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlarmModelsAlarmModelNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['alarm-models']>['versions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAlarmModelsAlarmModelNameVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDetectorModelsDetectorModelNameVersionsQueryKey(
  params: Parameters<(typeof client)['detector-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['detector-models']>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'detector-models',
    '/detector-models/{detectorModelName}/versions',
    params,
    keyArgs,
  ] as const
}

export function getDetectorModelsDetectorModelNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['detector-models']>[0],
  options?: Parameters<ReturnType<(typeof client)['detector-models']>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorModelsDetectorModelNameVersionsQueryKey>
  >({
    queryKey: getDetectorModelsDetectorModelNameVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['detector-models'](params).versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectDetectorModelsDetectorModelNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['detector-models']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['detector-models']>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorModelsDetectorModelNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['detector-models']>['versions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDetectorModelsDetectorModelNameVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostInputRoutingsMutationKey() {
  return ['input-routings', '/input-routings', 'POST'] as const
}

export function getPostInputRoutingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['input-routings']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['input-routings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['input-routings']['post']>[0]
      options?: Parameters<(typeof client)['input-routings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInputRoutingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['input-routings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostInputRoutings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['input-routings']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['input-routings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['input-routings']['post']>[0]
          options?: Parameters<(typeof client)['input-routings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInputRoutingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTagsResourceArnQueryKey(
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#resourceArn', '/tags#resourceArn', keyArgs] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tags#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags#resourceArn', '/tags#resourceArn', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
      options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
          options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAnalysisDetectorModelsIndexMutationKey() {
  return ['analysis', '/analysis/detector-models/', 'POST'] as const
}

export function getPostAnalysisDetectorModelsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.analysis)['detector-models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.analysis)['detector-models']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.analysis)['detector-models']['post']>[0]
      options?: Parameters<(typeof client.analysis)['detector-models']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalysisDetectorModelsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analysis['detector-models'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnalysisDetectorModelsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.analysis)['detector-models']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.analysis)['detector-models']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.analysis)['detector-models']['post']>[0]
          options?: Parameters<(typeof client.analysis)['detector-models']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnalysisDetectorModelsIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteTagsResourceArnTagKeysMutationKey() {
  return ['tags#resourceArn&tagKeys', '/tags#resourceArn&tagKeys', 'DELETE'] as const
}

export function getDeleteTagsResourceArnTagKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
      options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsResourceArnTagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn&tagKeys'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
          options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTagsResourceArnTagKeysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
