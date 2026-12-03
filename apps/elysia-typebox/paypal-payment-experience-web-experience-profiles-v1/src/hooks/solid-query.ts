import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1PaymentExperienceWebProfilesQueryKey() {
  return ['v1', '/v1/payment-experience/web-profiles'] as const
}

export function getV1PaymentExperienceWebProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentExperienceWebProfilesQueryKey>
  >({
    queryKey: getV1PaymentExperienceWebProfilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-experience']['web-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1PaymentExperienceWebProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentExperienceWebProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentExperienceWebProfilesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1PaymentExperienceWebProfilesMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles', 'POST'] as const
}

export function getPostV1PaymentExperienceWebProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[0]
      options: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentExperienceWebProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']['web-profiles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PaymentExperienceWebProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[0]
            options: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentExperienceWebProfilesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1PaymentExperienceWebProfilesIdQueryKey(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
) {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', params] as const
}

export function getV1PaymentExperienceWebProfilesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentExperienceWebProfilesIdQueryKey>
  >({
    queryKey: getV1PaymentExperienceWebProfilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1PaymentExperienceWebProfilesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentExperienceWebProfilesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentExperienceWebProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV1PaymentExperienceWebProfilesIdMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'PUT'] as const
}

export function getPutV1PaymentExperienceWebProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentExperienceWebProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentExperienceWebProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1PaymentExperienceWebProfilesIdMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'DELETE'] as const
}

export function getDeleteV1PaymentExperienceWebProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentExperienceWebProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1PaymentExperienceWebProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchV1PaymentExperienceWebProfilesIdMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'PATCH'] as const
}

export function getPatchV1PaymentExperienceWebProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PaymentExperienceWebProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV1PaymentExperienceWebProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
