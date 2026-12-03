import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getBetKey() {
  return ['bet'] as const
}

export function getBetslipsKey() {
  return ['betslips'] as const
}

export function getFreebetsKey() {
  return ['freebets'] as const
}

export function getHistoryKey() {
  return ['history'] as const
}

export function getBetIdKey() {
  return ['{betId}'] as const
}

export function getPostBetComplexMutationKey() {
  return ['bet', '/bet/complex', 'POST'] as const
}

export function getPostBetComplexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bet.complex.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bet.complex.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bet.complex.post>[0]
      options: Parameters<typeof client.bet.complex.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetComplexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bet.complex.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBetComplex<
  TError = Exclude<Awaited<ReturnType<typeof client.bet.complex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bet.complex.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bet.complex.post>[0]
          options: Parameters<typeof client.bet.complex.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBetComplexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBetSingleMutationKey() {
  return ['bet', '/bet/single', 'POST'] as const
}

export function getPostBetSingleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bet.single.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bet.single.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bet.single.post>[0]
      options: Parameters<typeof client.bet.single.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetSingleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bet.single.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBetSingle<
  TError = Exclude<Awaited<ReturnType<typeof client.bet.single.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bet.single.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bet.single.post>[0]
          options: Parameters<typeof client.bet.single.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBetSingleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBetslipsMutationKey() {
  return ['betslips', '/betslips', 'POST'] as const
}

export function getPostBetslipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.betslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.betslips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.betslips.post>[0]
      options: Parameters<typeof client.betslips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBetslipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.betslips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBetslips<
  TError = Exclude<Awaited<ReturnType<typeof client.betslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.betslips.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.betslips.post>[0]
          options: Parameters<typeof client.betslips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBetslipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getFreebetsQueryKey(options: Parameters<typeof client.freebets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['freebets', '/freebets', keyArgs] as const
}

export function getFreebetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.freebets.get>>['error'], null>,
>(options: Parameters<typeof client.freebets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFreebetsQueryKey>
  >({
    queryKey: getFreebetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.freebets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectFreebets<
  TData = Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.freebets.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.freebets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFreebetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.freebets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFreebetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getHistoryQueryKey(options: Parameters<typeof client.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['history', '/history', keyArgs] as const
}

export function getHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(options: Parameters<typeof client.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHistoryQueryKey>
  >({
    queryKey: getHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectHistory<
  TData = Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.history.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.history.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutBetIdCashinMutationKey() {
  return ['{betId}', '/{betId}/cashin', 'PUT'] as const
}

export function getPutBetIdCashinMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['cashin']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['cashin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['cashin']['put']>[0]
      options: Parameters<ReturnType<typeof client>['cashin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBetIdCashinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).cashin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBetIdCashin<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['cashin']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['cashin']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['cashin']['put']>[0]
          options: Parameters<ReturnType<typeof client>['cashin']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBetIdCashinMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
