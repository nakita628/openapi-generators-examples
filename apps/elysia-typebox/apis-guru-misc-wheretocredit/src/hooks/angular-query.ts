import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApi10CalculateMutationKey() {
  return ['api', '/api/1.0/calculate', 'POST'] as const
}

export function getPostApi10CalculateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['1.0']['calculate']['post']>[0]
      options?: Parameters<(typeof client.api)['1.0']['calculate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApi10CalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['1.0'].calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApi10Calculate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1.0']['calculate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['1.0']['calculate']['post']>[0]
          options?: Parameters<(typeof client.api)['1.0']['calculate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApi10CalculateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApi10ProgramsQueryKey() {
  return ['api', '/api/1.0/programs'] as const
}

export function getApi10ProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api)['1.0']['programs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApi10ProgramsQueryKey>
  >({
    queryKey: getApi10ProgramsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['1.0'].programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApi10Programs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['1.0']['programs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApi10ProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api)['1.0']['programs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApi10ProgramsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
