import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getOperationCancelJobActionCancelJobKey() {
  return ['#Operation=CancelJob&Action=CancelJob'] as const
}

export function getOperationCreateJobActionCreateJobKey() {
  return ['#Operation=CreateJob&Action=CreateJob'] as const
}

export function getOperationGetShippingLabelActionGetShippingLabelKey() {
  return ['#Operation=GetShippingLabel&Action=GetShippingLabel'] as const
}

export function getOperationGetStatusActionGetStatusKey() {
  return ['#Operation=GetStatus&Action=GetStatus'] as const
}

export function getOperationListJobsActionListJobsKey() {
  return ['#Operation=ListJobs&Action=ListJobs'] as const
}

export function getOperationUpdateJobActionUpdateJobKey() {
  return ['#Operation=UpdateJob&Action=UpdateJob'] as const
}

export function getOperationCancelJobActionCancelJobQueryKey(
  options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=CancelJob&Action=CancelJob',
    '/#Operation=CancelJob&Action=CancelJob',
    keyArgs,
  ] as const
}

export function getOperationCancelJobActionCancelJobQueryOptions(
  options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>[0],
) {
  return {
    queryKey: getOperationCancelJobActionCancelJobQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Operation=CancelJob&Action=CancelJob'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOperationCancelJobActionCancelJob<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationCancelJobActionCancelJobQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationCancelJobActionCancelJobQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Operation=CancelJob&Action=CancelJob'].get({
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

export function getPostOperationCancelJobActionCancelJobMutationKey() {
  return [
    '#Operation=CancelJob&Action=CancelJob',
    '/#Operation=CancelJob&Action=CancelJob',
    'POST',
  ] as const
}

export function getPostOperationCancelJobActionCancelJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[0]
      options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationCancelJobActionCancelJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Operation=CancelJob&Action=CancelJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationCancelJobActionCancelJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[0]
            options: Parameters<(typeof client)['#Operation=CancelJob&Action=CancelJob']['post']>[1]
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
  const mutationDefaults = getPostOperationCancelJobActionCancelJobMutationOptions<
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

export function getOperationCreateJobActionCreateJobQueryKey(
  options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=CreateJob&Action=CreateJob',
    '/#Operation=CreateJob&Action=CreateJob',
    keyArgs,
  ] as const
}

export function getOperationCreateJobActionCreateJobQueryOptions(
  options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>[0],
) {
  return {
    queryKey: getOperationCreateJobActionCreateJobQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Operation=CreateJob&Action=CreateJob'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOperationCreateJobActionCreateJob<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationCreateJobActionCreateJobQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationCreateJobActionCreateJobQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Operation=CreateJob&Action=CreateJob'].get({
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

export function getPostOperationCreateJobActionCreateJobMutationKey() {
  return [
    '#Operation=CreateJob&Action=CreateJob',
    '/#Operation=CreateJob&Action=CreateJob',
    'POST',
  ] as const
}

export function getPostOperationCreateJobActionCreateJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[0]
      options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationCreateJobActionCreateJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Operation=CreateJob&Action=CreateJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationCreateJobActionCreateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[0]
            options: Parameters<(typeof client)['#Operation=CreateJob&Action=CreateJob']['post']>[1]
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
  const mutationDefaults = getPostOperationCreateJobActionCreateJobMutationOptions<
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

export function getOperationGetShippingLabelActionGetShippingLabelQueryKey(
  options: Parameters<
    (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=GetShippingLabel&Action=GetShippingLabel',
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    keyArgs,
  ] as const
}

export function getOperationGetShippingLabelActionGetShippingLabelQueryOptions(
  options: Parameters<
    (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
  >[0],
) {
  return {
    queryKey: getOperationGetShippingLabelActionGetShippingLabelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client[
        '#Operation=GetShippingLabel&Action=GetShippingLabel'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOperationGetShippingLabelActionGetShippingLabel<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationGetShippingLabelActionGetShippingLabelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationGetShippingLabelActionGetShippingLabelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client[
          '#Operation=GetShippingLabel&Action=GetShippingLabel'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOperationGetShippingLabelActionGetShippingLabelMutationKey() {
  return [
    '#Operation=GetShippingLabel&Action=GetShippingLabel',
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    'POST',
  ] as const
}

export function getPostOperationGetShippingLabelActionGetShippingLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationGetShippingLabelActionGetShippingLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Operation=GetShippingLabel&Action=GetShippingLabel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationGetShippingLabelActionGetShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Operation=GetShippingLabel&Action=GetShippingLabel']['post']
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
  const mutationDefaults = getPostOperationGetShippingLabelActionGetShippingLabelMutationOptions<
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

export function getOperationGetStatusActionGetStatusQueryKey(
  options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=GetStatus&Action=GetStatus',
    '/#Operation=GetStatus&Action=GetStatus',
    keyArgs,
  ] as const
}

export function getOperationGetStatusActionGetStatusQueryOptions(
  options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>[0],
) {
  return {
    queryKey: getOperationGetStatusActionGetStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Operation=GetStatus&Action=GetStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOperationGetStatusActionGetStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationGetStatusActionGetStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationGetStatusActionGetStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Operation=GetStatus&Action=GetStatus'].get({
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

export function getPostOperationGetStatusActionGetStatusMutationKey() {
  return [
    '#Operation=GetStatus&Action=GetStatus',
    '/#Operation=GetStatus&Action=GetStatus',
    'POST',
  ] as const
}

export function getPostOperationGetStatusActionGetStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[0]
      options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationGetStatusActionGetStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Operation=GetStatus&Action=GetStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationGetStatusActionGetStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[0]
            options: Parameters<(typeof client)['#Operation=GetStatus&Action=GetStatus']['post']>[1]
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
  const mutationDefaults = getPostOperationGetStatusActionGetStatusMutationOptions<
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

export function getOperationListJobsActionListJobsQueryKey(
  options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=ListJobs&Action=ListJobs',
    '/#Operation=ListJobs&Action=ListJobs',
    keyArgs,
  ] as const
}

export function getOperationListJobsActionListJobsQueryOptions(
  options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>[0],
) {
  return {
    queryKey: getOperationListJobsActionListJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Operation=ListJobs&Action=ListJobs'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOperationListJobsActionListJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationListJobsActionListJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationListJobsActionListJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Operation=ListJobs&Action=ListJobs'].get({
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

export function getPostOperationListJobsActionListJobsMutationKey() {
  return [
    '#Operation=ListJobs&Action=ListJobs',
    '/#Operation=ListJobs&Action=ListJobs',
    'POST',
  ] as const
}

export function getPostOperationListJobsActionListJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[0]
      options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationListJobsActionListJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Operation=ListJobs&Action=ListJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationListJobsActionListJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[0]
            options: Parameters<(typeof client)['#Operation=ListJobs&Action=ListJobs']['post']>[1]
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
  const mutationDefaults = getPostOperationListJobsActionListJobsMutationOptions<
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

export function getOperationUpdateJobActionUpdateJobQueryKey(
  options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Operation=UpdateJob&Action=UpdateJob',
    '/#Operation=UpdateJob&Action=UpdateJob',
    keyArgs,
  ] as const
}

export function getOperationUpdateJobActionUpdateJobQueryOptions(
  options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>[0],
) {
  return {
    queryKey: getOperationUpdateJobActionUpdateJobQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['#Operation=UpdateJob&Action=UpdateJob'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOperationUpdateJobActionUpdateJob<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOperationUpdateJobActionUpdateJobQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOperationUpdateJobActionUpdateJobQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['#Operation=UpdateJob&Action=UpdateJob'].get({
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

export function getPostOperationUpdateJobActionUpdateJobMutationKey() {
  return [
    '#Operation=UpdateJob&Action=UpdateJob',
    '/#Operation=UpdateJob&Action=UpdateJob',
    'POST',
  ] as const
}

export function getPostOperationUpdateJobActionUpdateJobMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[0]
      options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationUpdateJobActionUpdateJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Operation=UpdateJob&Action=UpdateJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostOperationUpdateJobActionUpdateJob<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[0]
            options: Parameters<(typeof client)['#Operation=UpdateJob&Action=UpdateJob']['post']>[1]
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
  const mutationDefaults = getPostOperationUpdateJobActionUpdateJobMutationOptions<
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
