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

export function getLeadKey() {
  return ['lead'] as const
}

export function getLeadLeadsQueryKey(options: Parameters<typeof client.lead.leads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lead', '/lead/leads', keyArgs] as const
}

export function getLeadLeadsQueryOptions(options: Parameters<typeof client.lead.leads.get>[0]) {
  return {
    queryKey: getLeadLeadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lead.leads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLeadLeads<
  TData = Extract<Awaited<ReturnType<typeof client.lead.leads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lead.leads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lead.leads.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lead.leads.get>>, { error: null }>['data'],
          ReturnType<typeof getLeadLeadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.lead.leads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLeadLeadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lead.leads.get({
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

export function getPostLeadLeadsMutationKey() {
  return ['lead', '/lead/leads', 'POST'] as const
}

export function getPostLeadLeadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lead.leads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lead.leads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.lead.leads.post>[0]
      options: Parameters<typeof client.lead.leads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeadLeadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lead.leads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLeadLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.lead.leads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lead.leads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.lead.leads.post>[0]
            options: Parameters<typeof client.lead.leads.post>[1]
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
  const mutationDefaults = getPostLeadLeadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLeadLeadsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lead.leads>[0]>,
  options: Parameters<ReturnType<typeof client.lead.leads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lead', '/lead/leads/{id}', toValue(params), keyArgs] as const
}

export function getLeadLeadsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lead.leads>[0]>,
  options: Parameters<ReturnType<typeof client.lead.leads>['get']>[0],
) {
  return {
    queryKey: computed(() => getLeadLeadsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lead
        .leads(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLeadLeadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lead.leads>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLeadLeadsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.lead.leads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLeadLeadsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lead
          .leads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLeadLeadsIdMutationKey() {
  return ['lead', '/lead/leads/{id}', 'DELETE'] as const
}

export function getDeleteLeadLeadsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lead.leads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lead.leads>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lead.leads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.lead.leads>['delete']>[0]
      options: Parameters<ReturnType<typeof client.lead.leads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLeadLeadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lead.leads(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLeadLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lead.leads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lead.leads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lead.leads>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.lead.leads>['delete']>[0]
            options: Parameters<ReturnType<typeof client.lead.leads>['delete']>[1]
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
  const mutationDefaults = getDeleteLeadLeadsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchLeadLeadsIdMutationKey() {
  return ['lead', '/lead/leads/{id}', 'PATCH'] as const
}

export function getPatchLeadLeadsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lead.leads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.lead.leads>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lead.leads>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.lead.leads>['patch']>[0]
      options: Parameters<ReturnType<typeof client.lead.leads>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLeadLeadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lead.leads(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLeadLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lead.leads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lead.leads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lead.leads>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.lead.leads>['patch']>[0]
            options: Parameters<ReturnType<typeof client.lead.leads>['patch']>[1]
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
  const mutationDefaults = getPatchLeadLeadsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
