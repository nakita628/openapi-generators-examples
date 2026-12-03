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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2AftermarketServicesCertificatesQueryKey() {
  return ['api', '/api/v2/AftermarketServices/Certificates'] as const
}

export function getApiV2AftermarketServicesCertificatesQueryOptions(
  options?: Parameters<typeof client.api.v2.AftermarketServices.Certificates.get>[0],
) {
  return {
    queryKey: getApiV2AftermarketServicesCertificatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AftermarketServices.Certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AftermarketServicesCertificates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Certificates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AftermarketServicesCertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AftermarketServices.Certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AftermarketServicesCertificatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AftermarketServices.Certificates.get({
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

export function getPutApiV2AftermarketServicesECUsSerialNumberMutationKey() {
  return ['api', '/api/v2/AftermarketServices/ECUs/{serialNumber}', 'PUT'] as const
}

export function getPutApiV2AftermarketServicesECUsSerialNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.ECUs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AftermarketServicesECUsSerialNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AftermarketServices.ECUs(toValue(params)).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AftermarketServicesECUsSerialNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.ECUs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v2.AftermarketServices.ECUs>['put']>[1]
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
  const mutationDefaults = getPutApiV2AftermarketServicesECUsSerialNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AftermarketServices.Engines(
        toValue(params),
      ).IQACodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2AftermarketServicesEnginesSerialNumberIQACodesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AftermarketServices.Engines(
          toValue(params),
        ).IQACodes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationKey() {
  return ['api', '/api/v2/AftermarketServices/Engines/{serialNumber}/IQACodes', 'PUT'] as const
}

export function getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AftermarketServices.Engines(
        toValue(params),
      ).IQACodes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AftermarketServicesEnginesSerialNumberIQACodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v2.AftermarketServices.Engines>['IQACodes']['put']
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
  const mutationDefaults = getPutApiV2AftermarketServicesEnginesSerialNumberIQACodesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/AftermarketServices/Engines/{serialNumber}/ProductionData',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AftermarketServices.Engines(
        toValue(params),
      ).ProductionData.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AftermarketServicesEnginesSerialNumberProductionData<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AftermarketServices.Engines>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v2.AftermarketServices.Engines
                >['ProductionData']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v2.AftermarketServices.Engines
                >['ProductionData']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v2.AftermarketServices.Engines>['ProductionData']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2AftermarketServicesEnginesSerialNumberProductionDataQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AftermarketServices.Engines(
          toValue(params),
        ).ProductionData.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AftermarketServicesHelloQueryKey() {
  return ['api', '/api/v2/AftermarketServices/Hello'] as const
}

export function getApiV2AftermarketServicesHelloQueryOptions(
  options?: Parameters<typeof client.api.v2.AftermarketServices.Hello.get>[0],
) {
  return {
    queryKey: getApiV2AftermarketServicesHelloQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AftermarketServices.Hello.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AftermarketServicesHello<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AftermarketServices.Hello.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AftermarketServicesHelloQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AftermarketServices.Hello.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AftermarketServicesHelloQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AftermarketServices.Hello.get({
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

export function getApiV2AftermarketServicesUserStatusesQueryKey(
  options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AftermarketServices/UserStatuses', keyArgs] as const
}

export function getApiV2AftermarketServicesUserStatusesQueryOptions(
  options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0],
) {
  return {
    queryKey: getApiV2AftermarketServicesUserStatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AftermarketServices.UserStatuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AftermarketServicesUserStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AftermarketServicesUserStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AftermarketServicesUserStatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AftermarketServices.UserStatuses.get({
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

export function getPutApiV2AftermarketServicesUserStatusesMutationKey() {
  return ['api', '/api/v2/AftermarketServices/UserStatuses', 'PUT'] as const
}

export function getPutApiV2AftermarketServicesUserStatusesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[0]
      options?: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AftermarketServicesUserStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AftermarketServices.UserStatuses.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AftermarketServicesUserStatuses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AftermarketServices.UserStatuses.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[0]
            options?: Parameters<typeof client.api.v2.AftermarketServices.UserStatuses.put>[1]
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
  const mutationDefaults = getPutApiV2AftermarketServicesUserStatusesMutationOptions<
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

export function getPutApiV2AuthenticatedUsersUserIDTokensMutationKey() {
  return ['api', '/api/v2/AuthenticatedUsers/{UserID}/Tokens', 'PUT'] as const
}

export function getPutApiV2AuthenticatedUsersUserIDTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthenticatedUsers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthenticatedUsersUserIDTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthenticatedUsers(toValue(params))
        .Tokens.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthenticatedUsersUserIDTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthenticatedUsers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthenticatedUsers>['Tokens']['put']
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
  const mutationDefaults = getPutApiV2AuthenticatedUsersUserIDTokensMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2AuthenticationMutationKey() {
  return ['api', '/api/v2/Authentication', 'POST'] as const
}

export function getPostApiV2AuthenticationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Authentication.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthenticationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Authentication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Authentication<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Authentication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Authentication.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Authentication.post>[0]
            options?: Parameters<typeof client.api.v2.Authentication.post>[1]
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
  const mutationDefaults = getPostApiV2AuthenticationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthenticationIsAliveQueryKey() {
  return ['api', '/api/v2/Authentication/IsAlive'] as const
}

export function getApiV2AuthenticationIsAliveQueryOptions(
  options?: Parameters<typeof client.api.v2.Authentication.IsAlive.get>[0],
) {
  return {
    queryKey: getApiV2AuthenticationIsAliveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Authentication.IsAlive.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthenticationIsAlive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Authentication.IsAlive.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthenticationIsAliveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Authentication.IsAlive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AuthenticationIsAliveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Authentication.IsAlive.get({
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

export function getPostApiV2AuthenticationRequestPasswordResetMutationKey() {
  return ['api', '/api/v2/Authentication/RequestPasswordReset', 'POST'] as const
}

export function getPostApiV2AuthenticationRequestPasswordResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthenticationRequestPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Authentication.RequestPasswordReset.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthenticationRequestPasswordReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Authentication.RequestPasswordReset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[0]
            options?: Parameters<typeof client.api.v2.Authentication.RequestPasswordReset.post>[1]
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
  const mutationDefaults = getPostApiV2AuthenticationRequestPasswordResetMutationOptions<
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

export function getPostApiV2AuthenticationResetPaswordMutationKey() {
  return ['api', '/api/v2/Authentication/ResetPasword', 'POST'] as const
}

export function getPostApiV2AuthenticationResetPaswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[0]
      options?: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthenticationResetPaswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Authentication.ResetPasword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthenticationResetPasword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Authentication.ResetPasword.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[0]
            options?: Parameters<typeof client.api.v2.Authentication.ResetPasword.post>[1]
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
  const mutationDefaults = getPostApiV2AuthenticationResetPaswordMutationOptions<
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

export function getApiV2AuthorizationCategoriesQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCategories', keyArgs] as const
}

export function getApiV2AuthorizationCategoriesQueryOptions(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0],
) {
  return {
    queryKey: getApiV2AuthorizationCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AuthorizationCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AuthorizationCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AuthorizationCategories.get({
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

export function getPostApiV2AuthorizationCategoriesMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories', 'POST'] as const
}

export function getPostApiV2AuthorizationCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCategories.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCategories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.AuthorizationCategories.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationCategories.post>[1]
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
  const mutationDefaults = getPostApiV2AuthorizationCategoriesMutationOptions<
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

export function getApiV2AuthorizationCategoriesUsersQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCategories/Users', keyArgs] as const
}

export function getApiV2AuthorizationCategoriesUsersQueryOptions(
  options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0],
) {
  return {
    queryKey: getApiV2AuthorizationCategoriesUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AuthorizationCategories.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCategoriesUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCategories.Users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCategoriesUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCategories.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AuthorizationCategoriesUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AuthorizationCategories.Users.get({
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

export function getPutApiV2AuthorizationCategoriesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}', 'PUT'] as const
}

export function getPutApiV2AuthorizationCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthorizationCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCategories(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthorizationCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['put']>[1]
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
  const mutationDefaults = getPutApiV2AuthorizationCategoriesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2AuthorizationCategoriesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCategories(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCategories>['delete']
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
  const mutationDefaults = getDeleteApiV2AuthorizationCategoriesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}/Users/{userID}', 'POST'] as const
}

export function getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCategories(toValue(params))
        .Users(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCategoriesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['post']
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
  const mutationDefaults = getPostApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/AuthorizationCategories/{id}/Users/{userID}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCategories(toValue(params))
        .Users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCategoriesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCategories>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCategories>['Users']
              >['delete']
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
  const mutationDefaults = getDeleteApiV2AuthorizationCategoriesIdUsersUserIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodeDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCodeDefinitions', keyArgs] as const
}

export function getApiV2AuthorizationCodeDefinitionsQueryOptions(
  options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0],
) {
  return {
    queryKey: getApiV2AuthorizationCodeDefinitionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCodeDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCodeDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AuthorizationCodeDefinitionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.get({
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

export function getPostApiV2AuthorizationCodeDefinitionsMutationKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions', 'POST'] as const
}

export function getPostApiV2AuthorizationCodeDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCodeDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCodeDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCodeDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationCodeDefinitions.post>[1]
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
  const mutationDefaults = getPostApiV2AuthorizationCodeDefinitionsMutationOptions<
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

export function getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey() {
  return [
    'api',
    '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    'POST',
  ] as const
}

export function getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(toValue(params))
        .Categories(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['post']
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
  const mutationDefaults =
    getPostApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey() {
  return [
    'api',
    '/api/v2/AuthorizationCodeDefinitions/{ID}/Categories/{categoryID}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(toValue(params))
        .Categories(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['Categories']
              >['delete']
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
  const mutationDefaults =
    getDeleteApiV2AuthorizationCodeDefinitionsIDCategoriesCategoryIDMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodeDefinitionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
) {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', toValue(params)] as const
}

export function getApiV2AuthorizationCodeDefinitionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AuthorizationCodeDefinitionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCodeDefinitionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCodeDefinitionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AuthorizationCodeDefinitionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodeDefinitions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2AuthorizationCodeDefinitionsIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', 'PUT'] as const
}

export function getPutApiV2AuthorizationCodeDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthorizationCodeDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['put']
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
  const mutationDefaults = getPutApiV2AuthorizationCodeDefinitionsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodeDefinitions/{id}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCodeDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCodeDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodeDefinitions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCodeDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodeDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.AuthorizationCodeDefinitions>['delete']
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
  const mutationDefaults = getDeleteApiV2AuthorizationCodeDefinitionsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodesQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationCodes', keyArgs] as const
}

export function getApiV2AuthorizationCodesQueryOptions(
  options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0],
) {
  return {
    queryKey: getApiV2AuthorizationCodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AuthorizationCodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationCodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AuthorizationCodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AuthorizationCodes.get({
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

export function getPostApiV2AuthorizationCodesMutationKey() {
  return ['api', '/api/v2/AuthorizationCodes', 'POST'] as const
}

export function getPostApiV2AuthorizationCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationCodes.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationCodes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationCodes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationCodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationCodes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.AuthorizationCodes.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationCodes.post>[1]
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
  const mutationDefaults = getPostApiV2AuthorizationCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}', toValue(params)] as const
}

export function getApiV2AuthorizationCodesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AuthorizationCodesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCodesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AuthorizationCodesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2AuthorizationCodesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodes/{id}', 'PUT'] as const
}

export function getPutApiV2AuthorizationCodesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AuthorizationCodesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['put']>[1]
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
  const mutationDefaults = getPutApiV2AuthorizationCodesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV2AuthorizationCodesIdMutationKey() {
  return ['api', '/api/v2/AuthorizationCodes/{id}', 'DELETE'] as const
}

export function getDeleteApiV2AuthorizationCodesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AuthorizationCodesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AuthorizationCodesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2AuthorizationCodesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodesIdContactInformationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}/ContactInformation', toValue(params)] as const
}

export function getApiV2AuthorizationCodesIdContactInformationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV2AuthorizationCodesIdContactInformationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(toValue(params))
        .ContactInformation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCodesIdContactInformation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCodesIdContactInformationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.AuthorizationCodes>['ContactInformation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AuthorizationCodesIdContactInformationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(toValue(params))
          .ContactInformation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AuthorizationCodesIdValidateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
) {
  return ['api', '/api/v2/AuthorizationCodes/{id}/Validate', toValue(params)] as const
}

export function getApiV2AuthorizationCodesIdValidateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AuthorizationCodesIdValidateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .AuthorizationCodes(toValue(params))
        .Validate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationCodesIdValidate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.AuthorizationCodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationCodesIdValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.AuthorizationCodes>['Validate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AuthorizationCodesIdValidateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .AuthorizationCodes(toValue(params))
          .Validate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2AuthorizationContactInformationQueryKey(
  options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/AuthorizationContactInformation', keyArgs] as const
}

export function getApiV2AuthorizationContactInformationQueryOptions(
  options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0],
) {
  return {
    queryKey: getApiV2AuthorizationContactInformationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.AuthorizationContactInformation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AuthorizationContactInformation<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AuthorizationContactInformationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AuthorizationContactInformationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.AuthorizationContactInformation.get({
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

export function getPostApiV2AuthorizationContactInformationMutationKey() {
  return ['api', '/api/v2/AuthorizationContactInformation', 'POST'] as const
}

export function getPostApiV2AuthorizationContactInformationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[0]
      options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AuthorizationContactInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.AuthorizationContactInformation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2AuthorizationContactInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.AuthorizationContactInformation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[0]
            options?: Parameters<typeof client.api.v2.AuthorizationContactInformation.post>[1]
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
  const mutationDefaults = getPostApiV2AuthorizationContactInformationMutationOptions<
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

export function getApiV2BrandsQueryKey() {
  return ['api', '/api/v2/Brands'] as const
}

export function getApiV2BrandsQueryOptions(
  options?: Parameters<typeof client.api.v2.Brands.get>[0],
) {
  return {
    queryKey: getApiV2BrandsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Brands.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Brands<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Brands.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Brands.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2BrandsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Brands.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2BrandsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Brands.get({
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

export function getApiV2BundlesQueryKey(options?: Parameters<typeof client.api.v2.Bundles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Bundles', keyArgs] as const
}

export function getApiV2BundlesQueryOptions(
  options?: Parameters<typeof client.api.v2.Bundles.get>[0],
) {
  return {
    queryKey: getApiV2BundlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Bundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Bundles<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2BundlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Bundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2BundlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Bundles.get({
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

export function getPostApiV2BundlesMutationKey() {
  return ['api', '/api/v2/Bundles', 'POST'] as const
}

export function getPostApiV2BundlesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Bundles.post>[0]
      options?: Parameters<typeof client.api.v2.Bundles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2BundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Bundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Bundles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Bundles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Bundles.post>[0]
            options?: Parameters<typeof client.api.v2.Bundles.post>[1]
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
  const mutationDefaults = getPostApiV2BundlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2BundlesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Bundles>[0]>,
) {
  return ['api', '/api/v2/Bundles/{ID}', toValue(params)] as const
}

export function getApiV2BundlesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Bundles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2BundlesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Bundles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2BundlesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Bundles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BundlesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2BundlesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Bundles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2BundlesIDMutationKey() {
  return ['api', '/api/v2/Bundles/{ID}', 'PUT'] as const
}

export function getPutApiV2BundlesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Bundles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2BundlesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Bundles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Bundles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['put']>[1]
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
  const mutationDefaults = getPutApiV2BundlesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2BundlesIDMutationKey() {
  return ['api', '/api/v2/Bundles/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2BundlesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Bundles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2BundlesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Bundles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2BundlesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Bundles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Bundles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Bundles>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2BundlesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClientsQueryKey(options?: Parameters<typeof client.api.v2.Clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients', keyArgs] as const
}

export function getApiV2ClientsQueryOptions(
  options?: Parameters<typeof client.api.v2.Clients.get>[0],
) {
  return {
    queryKey: getApiV2ClientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Clients<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Clients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Clients.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2ClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ClientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Clients.get({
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

export function getApiV2ClientsClientIDCachedFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ClientID}/CachedFiles', toValue(params), keyArgs] as const
}

export function getApiV2ClientsClientIDCachedFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ClientsClientIDCachedFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Clients(toValue(params))
        .CachedFiles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ClientsClientIDCachedFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ClientsClientIDCachedFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.Clients>['CachedFiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ClientsClientIDCachedFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Clients(toValue(params))
          .CachedFiles.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2ClientsClientIDPackageReportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
) {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports', toValue(params)] as const
}

export function getApiV2ClientsClientIDPackageReportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ClientsClientIDPackageReportsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Clients(toValue(params))
        .PackageReports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ClientsClientIDPackageReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ClientsClientIDPackageReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ClientsClientIDPackageReportsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Clients(toValue(params))
          .PackageReports.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ClientsClientIDPackageReportsMutationKey() {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports', 'PUT'] as const
}

export function getPutApiV2ClientsClientIDPackageReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ClientsClientIDPackageReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Clients(toValue(params))
        .PackageReports.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ClientsClientIDPackageReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.Clients>['PackageReports']['put']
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
  const mutationDefaults = getPutApiV2ClientsClientIDPackageReportsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2ClientsClientIDPackageReportsBatchMutationKey() {
  return ['api', '/api/v2/Clients/{ClientID}/PackageReports/Batch', 'PUT'] as const
}

export function getPutApiV2ClientsClientIDPackageReportsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ClientsClientIDPackageReportsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Clients(toValue(params))
        .PackageReports.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ClientsClientIDPackageReportsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.Clients>['PackageReports']['Batch']['put']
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
  const mutationDefaults = getPutApiV2ClientsClientIDPackageReportsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClientsIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
) {
  return ['api', '/api/v2/Clients/{ID}', toValue(params)] as const
}

export function getApiV2ClientsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Clients>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ClientsIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Clients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ClientsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ClientsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ClientsIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Clients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ClientsIDMutationKey() {
  return ['api', '/api/v2/Clients/{ID}', 'PUT'] as const
}

export function getPutApiV2ClientsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ClientsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Clients(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ClientsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Clients>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Clients>['put']>[1]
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
  const mutationDefaults = getPutApiV2ClientsIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/Clients/{ID}/AvailableUpdateGroupSubscriptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Clients(toValue(params))
        .AvailableUpdateGroupSubscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ClientsIDAvailableUpdateGroupSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['AvailableUpdateGroupSubscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2ClientsIDAvailableUpdateGroupSubscriptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Clients(toValue(params))
          .AvailableUpdateGroupSubscriptions.get({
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

export function getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Clients/{ID}/UpdateGroupSubscriptions', toValue(params), keyArgs] as const
}

export function getApiV2ClientsIDUpdateGroupSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Clients(toValue(params))
        .UpdateGroupSubscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ClientsIDUpdateGroupSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.Clients>['UpdateGroupSubscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2ClientsIDUpdateGroupSubscriptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Clients(toValue(params))
          .UpdateGroupSubscriptions.get({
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

export function getPutApiV2ContentDefinitionAttributesBatchMutationKey() {
  return ['api', '/api/v2/ContentDefinitionAttributes/Batch', 'PUT'] as const
}

export function getPutApiV2ContentDefinitionAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentDefinitionAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentDefinitionAttributes.Batch.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentDefinitionAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.ContentDefinitionAttributes.Batch.put>[1]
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
  const mutationDefaults = getPutApiV2ContentDefinitionAttributesBatchMutationOptions<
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

export function getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    'PUT',
  ] as const
}

export function getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitionAttributes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentDefinitionAttributesContentDefinitionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['put']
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
  const mutationDefaults =
    getPutApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentDefinitionAttributes/{contentDefinitionAttributeID}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitionAttributes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitionAttributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitionAttributes>['delete']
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
  const mutationDefaults =
    getDeleteApiV2ContentDefinitionAttributesContentDefinitionAttributeIDMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentDefinitions', keyArgs] as const
}

export function getApiV2ContentDefinitionsQueryOptions(
  options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0],
) {
  return {
    queryKey: getApiV2ContentDefinitionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.ContentDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ContentDefinitionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.ContentDefinitions.get({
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

export function getPostApiV2ContentDefinitionsMutationKey() {
  return ['api', '/api/v2/ContentDefinitions', 'POST'] as const
}

export function getPostApiV2ContentDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.ContentDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentDefinitions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.ContentDefinitions.post>[0]
            options?: Parameters<typeof client.api.v2.ContentDefinitions.post>[1]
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
  const mutationDefaults = getPostApiV2ContentDefinitionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentDefinitionsContentDefinitionIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentDefinitions/{contentDefinitionID}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2ContentDefinitionsContentDefinitionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2ContentDefinitionsContentDefinitionIDQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentDefinitionsContentDefinitionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2ContentDefinitionsContentDefinitionIDQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ContentDefinitionsContentDefinitionIDMutationKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', 'PUT'] as const
}

export function getPutApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentDefinitionsContentDefinitionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['put']>[1]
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
  const mutationDefaults = getPutApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}', 'DELETE'] as const
}

export function getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentDefinitionsContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2ContentDefinitionsContentDefinitionIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(toValue(params))
        .Attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2ContentDefinitionsContentDefinitionIDAttributesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ContentDefinitions(toValue(params))
          .Attributes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationKey() {
  return ['api', '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes', 'POST'] as const
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(toValue(params))
        .Attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentDefinitionsContentDefinitionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['post']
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
  const mutationDefaults =
    getPostApiV2ContentDefinitionsContentDefinitionIDAttributesMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationKey() {
  return [
    'api',
    '/api/v2/ContentDefinitions/{contentDefinitionID}/Attributes/Batch',
    'POST',
  ] as const
}

export function getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentDefinitions(toValue(params))
        .Attributes.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentDefinitionsContentDefinitionIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentDefinitions>['Attributes']['Batch']['post']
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
  const mutationDefaults =
    getPostApiV2ContentDefinitionsContentDefinitionIDAttributesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentReleasesQueryKey(
  options?: Parameters<typeof client.api.v2.ContentReleases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentReleases', keyArgs] as const
}

export function getApiV2ContentReleasesQueryOptions(
  options?: Parameters<typeof client.api.v2.ContentReleases.get>[0],
) {
  return {
    queryKey: getApiV2ContentReleasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.ContentReleases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentReleases<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentReleases.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentReleasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentReleases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ContentReleasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.ContentReleases.get({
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

export function getPostApiV2ContentReleasesMutationKey() {
  return ['api', '/api/v2/ContentReleases', 'POST'] as const
}

export function getPostApiV2ContentReleasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentReleases.post>[0]
      options?: Parameters<typeof client.api.v2.ContentReleases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentReleases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentReleases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentReleases.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.ContentReleases.post>[0]
            options?: Parameters<typeof client.api.v2.ContentReleases.post>[1]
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
  const mutationDefaults = getPostApiV2ContentReleasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentReleasesContentReleaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentReleases>[0]>,
) {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', toValue(params)] as const
}

export function getApiV2ContentReleasesContentReleaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentReleases>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ContentReleasesContentReleaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ContentReleases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentReleasesContentReleaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentReleases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentReleasesContentReleaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ContentReleasesContentReleaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ContentReleases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ContentReleasesContentReleaseIdMutationKey() {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', 'PUT'] as const
}

export function getPutApiV2ContentReleasesContentReleaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentReleases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentReleasesContentReleaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentReleases(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentReleases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['put']>[1]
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
  const mutationDefaults = getPutApiV2ContentReleasesContentReleaseIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ContentReleasesContentReleaseIdMutationKey() {
  return ['api', '/api/v2/ContentReleases/{ContentReleaseId}', 'DELETE'] as const
}

export function getDeleteApiV2ContentReleasesContentReleaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentReleases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentReleasesContentReleaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentReleases(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentReleasesContentReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentReleases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentReleases>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentReleases>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2ContentReleasesContentReleaseIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2ContentSubmissionAttributesBatchMutationKey() {
  return ['api', '/api/v2/ContentSubmissionAttributes/Batch', 'PUT'] as const
}

export function getPutApiV2ContentSubmissionAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissionAttributes.Batch.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.ContentSubmissionAttributes.Batch.put>[1]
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
  const mutationDefaults = getPutApiV2ContentSubmissionAttributesBatchMutationOptions<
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

export function getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    'PUT',
  ] as const
}

export function getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionAttributes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionAttributesContentSubmissionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['put']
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
  const mutationDefaults =
    getPutApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey() {
  return [
    'api',
    '/api/v2/ContentSubmissionAttributes/{contentSubmissionAttributeID}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionAttributes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionAttributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissionAttributes>['delete']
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
  const mutationDefaults =
    getDeleteApiV2ContentSubmissionAttributesContentSubmissionAttributeIDMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentSubmissionTypesQueryKey(
  options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissionTypes', keyArgs] as const
}

export function getApiV2ContentSubmissionTypesQueryOptions(
  options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0],
) {
  return {
    queryKey: getApiV2ContentSubmissionTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.ContentSubmissionTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentSubmissionTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentSubmissionTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ContentSubmissionTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.ContentSubmissionTypes.get({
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

export function getPostApiV2ContentSubmissionTypesMutationKey() {
  return ['api', '/api/v2/ContentSubmissionTypes', 'POST'] as const
}

export function getPostApiV2ContentSubmissionTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissionTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissionTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentSubmissionTypes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[0]
            options?: Parameters<typeof client.api.v2.ContentSubmissionTypes.post>[1]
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
  const mutationDefaults = getPostApiV2ContentSubmissionTypesMutationOptions<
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

export function getApiV2ContentSubmissionTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]>,
) {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', toValue(params)] as const
}

export function getApiV2ContentSubmissionTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ContentSubmissionTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionTypes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentSubmissionTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentSubmissionTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ContentSubmissionTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ContentSubmissionTypes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ContentSubmissionTypesIdMutationKey() {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', 'PUT'] as const
}

export function getPutApiV2ContentSubmissionTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionTypes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['put']>[1]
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
  const mutationDefaults = getPutApiV2ContentSubmissionTypesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ContentSubmissionTypesIdMutationKey() {
  return ['api', '/api/v2/ContentSubmissionTypes/{id}', 'DELETE'] as const
}

export function getDeleteApiV2ContentSubmissionTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentSubmissionTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissionTypes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentSubmissionTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissionTypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissionTypes>['delete']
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
  const mutationDefaults = getDeleteApiV2ContentSubmissionTypesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentSubmissionsQueryKey(
  options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ContentSubmissions', keyArgs] as const
}

export function getApiV2ContentSubmissionsQueryOptions(
  options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0],
) {
  return {
    queryKey: getApiV2ContentSubmissionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.ContentSubmissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentSubmissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentSubmissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ContentSubmissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ContentSubmissionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.ContentSubmissions.get({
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

export function getPostApiV2ContentSubmissionsMutationKey() {
  return ['api', '/api/v2/ContentSubmissions', 'POST'] as const
}

export function getPostApiV2ContentSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.ContentSubmissions.post>[0]
      options?: Parameters<typeof client.api.v2.ContentSubmissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.ContentSubmissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.ContentSubmissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.ContentSubmissions.post>[0]
            options?: Parameters<typeof client.api.v2.ContentSubmissions.post>[1]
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
  const mutationDefaults = getPostApiV2ContentSubmissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentSubmissionsContentSubmissionIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2ContentSubmissionsContentSubmissionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2ContentSubmissionsContentSubmissionIDQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentSubmissionsContentSubmissionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2ContentSubmissionsContentSubmissionIDQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ContentSubmissionsContentSubmissionIDMutationKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', 'PUT'] as const
}

export function getPutApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ContentSubmissionsContentSubmissionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['put']>[1]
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
  const mutationDefaults = getPutApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}', 'DELETE'] as const
}

export function getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ContentSubmissionsContentSubmissionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2ContentSubmissionsContentSubmissionIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(toValue(params))
        .Attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2ContentSubmissionsContentSubmissionIDAttributesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(toValue(params))
          .Attributes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationKey() {
  return ['api', '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes', 'POST'] as const
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(toValue(params))
        .Attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissionsContentSubmissionIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['post']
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
  const mutationDefaults =
    getPostApiV2ContentSubmissionsContentSubmissionIDAttributesMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationKey() {
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}/Attributes/Batch',
    'POST',
  ] as const
}

export function getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(toValue(params))
        .Attributes.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ContentSubmissionsContentSubmissionIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.ContentSubmissions>['Attributes']['Batch']['post']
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
  const mutationDefaults =
    getPostApiV2ContentSubmissionsContentSubmissionIDAttributesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/ContentSubmissions/{contentSubmissionID}/Status',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2ContentSubmissionsContentSubmissionIDStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ContentSubmissions(toValue(params))
        .Status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContentSubmissionsContentSubmissionIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ContentSubmissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ContentSubmissions>['Status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2ContentSubmissionsContentSubmissionIDStatusQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ContentSubmissions(toValue(params))
          .Status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2DealerByCountryQueryKey(
  options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/DealerByCountry', keyArgs] as const
}

export function getApiV2DealerByCountryQueryOptions(
  options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0],
) {
  return {
    queryKey: getApiV2DealerByCountryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.DealerByCountry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2DealerByCountry<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.DealerByCountry.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2DealerByCountryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.DealerByCountry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2DealerByCountryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.DealerByCountry.get({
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

export function getApiV2DealersQueryKey(options?: Parameters<typeof client.api.v2.Dealers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Dealers', keyArgs] as const
}

export function getApiV2DealersQueryOptions(
  options?: Parameters<typeof client.api.v2.Dealers.get>[0],
) {
  return {
    queryKey: getApiV2DealersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Dealers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Dealers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Dealers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2DealersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Dealers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2DealersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Dealers.get({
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

export function getApiV2DealersDealerCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Dealers>[0]>,
) {
  return ['api', '/api/v2/Dealers/{DealerCode}', toValue(params)] as const
}

export function getApiV2DealersDealerCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Dealers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Dealers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2DealersDealerCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Dealers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2DealersDealerCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Dealers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Dealers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2DealersDealerCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Dealers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2DealersDealerCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Dealers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2FilesQueryKey(options?: Parameters<typeof client.api.v2.Files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Files', keyArgs] as const
}

export function getApiV2FilesQueryOptions(options?: Parameters<typeof client.api.v2.Files.get>[0]) {
  return {
    queryKey: getApiV2FilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Files<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Files.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2FilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2FilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Files.get({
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

export function getPostApiV2FilesMutationKey() {
  return ['api', '/api/v2/Files', 'POST'] as const
}

export function getPostApiV2FilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Files.post>[0]
      options?: Parameters<typeof client.api.v2.Files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2FilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Files.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Files.post>[0]
            options?: Parameters<typeof client.api.v2.Files.post>[1]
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
  const mutationDefaults = getPostApiV2FilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2FilesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
) {
  return ['api', '/api/v2/Files/{ID}', toValue(params)] as const
}

export function getApiV2FilesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Files>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2FilesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2FilesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2FilesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2FilesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2FilesIDMutationKey() {
  return ['api', '/api/v2/Files/{ID}', 'PUT'] as const
}

export function getPutApiV2FilesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2FilesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Files(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Files>['put']>[1]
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
  const mutationDefaults = getPutApiV2FilesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2FilesIDMutationKey() {
  return ['api', '/api/v2/Files/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2FilesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2FilesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Files(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2FilesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Files>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2FilesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2FilesIDFileContentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
) {
  return ['api', '/api/v2/Files/{ID}/FileContents', toValue(params)] as const
}

export function getApiV2FilesIDFileContentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2FilesIDFileContentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Files(toValue(params))
        .FileContents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2FilesIDFileContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2FilesIDFileContentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2FilesIDFileContentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Files(toValue(params))
          .FileContents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2FilesIDFileContentsMutationKey() {
  return ['api', '/api/v2/Files/{ID}/FileContents', 'PUT'] as const
}

export function getPutApiV2FilesIDFileContentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2FilesIDFileContentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Files(toValue(params))
        .FileContents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2FilesIDFileContents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Files>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Files>['FileContents']['put']>[1]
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
  const mutationDefaults = getPutApiV2FilesIDFileContentsMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2GlobalImageCategoriesQueryKey(
  options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImageCategories', keyArgs] as const
}

export function getApiV2GlobalImageCategoriesQueryOptions(
  options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0],
) {
  return {
    queryKey: getApiV2GlobalImageCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.GlobalImageCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GlobalImageCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GlobalImageCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.GlobalImageCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2GlobalImageCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.GlobalImageCategories.get({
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

export function getPostApiV2GlobalImageCategoriesMutationKey() {
  return ['api', '/api/v2/GlobalImageCategories', 'POST'] as const
}

export function getPostApiV2GlobalImageCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.GlobalImageCategories.post>[0]
      options?: Parameters<typeof client.api.v2.GlobalImageCategories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2GlobalImageCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.GlobalImageCategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2GlobalImageCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.GlobalImageCategories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.GlobalImageCategories.post>[0]
            options?: Parameters<typeof client.api.v2.GlobalImageCategories.post>[1]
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
  const mutationDefaults = getPostApiV2GlobalImageCategoriesMutationOptions<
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

export function getApiV2GlobalImageCategoriesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImageCategories>[0]>,
) {
  return ['api', '/api/v2/GlobalImageCategories/{ID}', toValue(params)] as const
}

export function getApiV2GlobalImageCategoriesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImageCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2GlobalImageCategoriesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .GlobalImageCategories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GlobalImageCategoriesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImageCategories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GlobalImageCategoriesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImageCategories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2GlobalImageCategoriesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .GlobalImageCategories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2GlobalImagesQueryKey(
  options?: Parameters<typeof client.api.v2.GlobalImages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImages', keyArgs] as const
}

export function getApiV2GlobalImagesQueryOptions(
  options?: Parameters<typeof client.api.v2.GlobalImages.get>[0],
) {
  return {
    queryKey: getApiV2GlobalImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.GlobalImages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GlobalImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.GlobalImages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GlobalImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.GlobalImages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2GlobalImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.GlobalImages.get({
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

export function getPostApiV2GlobalImagesMutationKey() {
  return ['api', '/api/v2/GlobalImages', 'POST'] as const
}

export function getPostApiV2GlobalImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.GlobalImages.post>[0]
      options?: Parameters<typeof client.api.v2.GlobalImages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2GlobalImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.GlobalImages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2GlobalImages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.GlobalImages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.GlobalImages.post>[0]
            options?: Parameters<typeof client.api.v2.GlobalImages.post>[1]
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
  const mutationDefaults = getPostApiV2GlobalImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2GlobalImagesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
) {
  return ['api', '/api/v2/GlobalImages/{ID}', toValue(params)] as const
}

export function getApiV2GlobalImagesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2GlobalImagesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .GlobalImages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GlobalImagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GlobalImagesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2GlobalImagesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .GlobalImages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2GlobalImagesIDMutationKey() {
  return ['api', '/api/v2/GlobalImages/{ID}', 'PUT'] as const
}

export function getPutApiV2GlobalImagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2GlobalImagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.GlobalImages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['put']>[1]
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
  const mutationDefaults = getPutApiV2GlobalImagesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2GlobalImagesIDMutationKey() {
  return ['api', '/api/v2/GlobalImages/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2GlobalImagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2GlobalImagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .GlobalImages(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2GlobalImagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2GlobalImagesIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2GlobalImagesIDImageContentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/GlobalImages/{ID}/ImageContents', toValue(params), keyArgs] as const
}

export function getApiV2GlobalImagesIDImageContentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2GlobalImagesIDImageContentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .GlobalImages(toValue(params))
        .ImageContents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GlobalImagesIDImageContents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GlobalImagesIDImageContentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2GlobalImagesIDImageContentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .GlobalImages(toValue(params))
          .ImageContents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2GlobalImagesIDImageContentsMutationKey() {
  return ['api', '/api/v2/GlobalImages/{ID}/ImageContents', 'PUT'] as const
}

export function getPutApiV2GlobalImagesIDImageContentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2GlobalImagesIDImageContentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .GlobalImages(toValue(params))
        .ImageContents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2GlobalImagesIDImageContents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.GlobalImages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.GlobalImages>['ImageContents']['put']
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
  const mutationDefaults = getPutApiV2GlobalImagesIDImageContentsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2LanguagesQueryKey(
  options?: Parameters<typeof client.api.v2.Languages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Languages', keyArgs] as const
}

export function getApiV2LanguagesQueryOptions(
  options?: Parameters<typeof client.api.v2.Languages.get>[0],
) {
  return {
    queryKey: getApiV2LanguagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Languages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Languages.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2LanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2LanguagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Languages.get({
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

export function getPostApiV2LanguagesMutationKey() {
  return ['api', '/api/v2/Languages', 'POST'] as const
}

export function getPostApiV2LanguagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Languages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Languages.post>[0]
      options?: Parameters<typeof client.api.v2.Languages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Languages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Languages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Languages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Languages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Languages.post>[0]
            options?: Parameters<typeof client.api.v2.Languages.post>[1]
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
  const mutationDefaults = getPostApiV2LanguagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2LanguagesLocaleIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Languages>[0]>,
) {
  return ['api', '/api/v2/Languages/{LocaleID}', toValue(params)] as const
}

export function getApiV2LanguagesLocaleIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Languages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Languages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2LanguagesLocaleIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Languages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LanguagesLocaleID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Languages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2LanguagesLocaleIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2LanguagesLocaleIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Languages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2LanguagesLocaleIDMutationKey() {
  return ['api', '/api/v2/Languages/{LocaleID}', 'PUT'] as const
}

export function getPutApiV2LanguagesLocaleIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Languages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2LanguagesLocaleIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Languages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Languages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Languages>['put']>[1]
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
  const mutationDefaults = getPutApiV2LanguagesLocaleIDMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV2LanguagesLocaleIDMutationKey() {
  return ['api', '/api/v2/Languages/{LocaleID}', 'DELETE'] as const
}

export function getDeleteApiV2LanguagesLocaleIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Languages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2LanguagesLocaleIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Languages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2LanguagesLocaleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Languages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Languages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Languages>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2LanguagesLocaleIDMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV2LicenseActivationsMutationKey() {
  return ['api', '/api/v2/LicenseActivations', 'POST'] as const
}

export function getPostApiV2LicenseActivationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.LicenseActivations.post>[0]
      options?: Parameters<typeof client.api.v2.LicenseActivations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LicenseActivationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.LicenseActivations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2LicenseActivations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.LicenseActivations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.LicenseActivations.post>[0]
            options?: Parameters<typeof client.api.v2.LicenseActivations.post>[1]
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
  const mutationDefaults = getPostApiV2LicenseActivationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2LicenseActivationsRegisterEDTLiteMutationKey() {
  return ['api', '/api/v2/LicenseActivations/RegisterEDTLite', 'POST'] as const
}

export function getPostApiV2LicenseActivationsRegisterEDTLiteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[0]
      options?: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LicenseActivationsRegisterEDTLiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.LicenseActivations.RegisterEDTLite.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2LicenseActivationsRegisterEDTLite<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[0]
            options?: Parameters<typeof client.api.v2.LicenseActivations.RegisterEDTLite.post>[1]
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
  const mutationDefaults = getPostApiV2LicenseActivationsRegisterEDTLiteMutationOptions<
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

export function getPutApiV2LicenseActivationsIDMutationKey() {
  return ['api', '/api/v2/LicenseActivations/{ID}', 'PUT'] as const
}

export function getPutApiV2LicenseActivationsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.LicenseActivations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2LicenseActivationsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .LicenseActivations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2LicenseActivationsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.LicenseActivations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['put']>[1]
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
  const mutationDefaults = getPutApiV2LicenseActivationsIDMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV2LicenseActivationsIDConfirmMutationKey() {
  return ['api', '/api/v2/LicenseActivations/{ID}/Confirm', 'PUT'] as const
}

export function getPutApiV2LicenseActivationsIDConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.LicenseActivations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2LicenseActivationsIDConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .LicenseActivations(toValue(params))
        .Confirm.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2LicenseActivationsIDConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.LicenseActivations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.LicenseActivations>['Confirm']['put']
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
  const mutationDefaults = getPutApiV2LicenseActivationsIDConfirmMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2LicensesQueryKey(
  options?: Parameters<typeof client.api.v2.Licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Licenses', keyArgs] as const
}

export function getApiV2LicensesQueryOptions(
  options?: Parameters<typeof client.api.v2.Licenses.get>[0],
) {
  return {
    queryKey: getApiV2LicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Licenses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Licenses.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2LicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2LicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Licenses.get({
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

export function getApiV2LicensesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Licenses>[0]>,
) {
  return ['api', '/api/v2/Licenses/{ID}', toValue(params)] as const
}

export function getApiV2LicensesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Licenses>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Licenses>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2LicensesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Licenses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LicensesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Licenses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Licenses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2LicensesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Licenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2LicensesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Licenses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2LogsQueryKey(options?: Parameters<typeof client.api.v2.Logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Logs', keyArgs] as const
}

export function getApiV2LogsQueryOptions(options?: Parameters<typeof client.api.v2.Logs.get>[0]) {
  return {
    queryKey: getApiV2LogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Logs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Logs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2LogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2LogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Logs.get({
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

export function getPostApiV2LogsMutationKey() {
  return ['api', '/api/v2/Logs', 'POST'] as const
}

export function getPostApiV2LogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Logs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v2.Logs.post>[0]
      options: Parameters<typeof client.api.v2.Logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2LogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Logs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Logs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v2.Logs.post>[0]
            options: Parameters<typeof client.api.v2.Logs.post>[1]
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
  const mutationDefaults = getPostApiV2LogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2LogsIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Logs>[0]>,
) {
  return ['api', '/api/v2/Logs/{ID}', toValue(params)] as const
}

export function getApiV2LogsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Logs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2LogsIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LogsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2LogsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2LogsIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2NotificationsMutationKey() {
  return ['api', '/api/v2/Notifications', 'POST'] as const
}

export function getPostApiV2NotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Notifications.post>[0]
      options?: Parameters<typeof client.api.v2.Notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2NotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Notifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Notifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Notifications.post>[0]
            options?: Parameters<typeof client.api.v2.Notifications.post>[1]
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
  const mutationDefaults = getPostApiV2NotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PackageTypesQueryKey(
  options?: Parameters<typeof client.api.v2.PackageTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PackageTypes', keyArgs] as const
}

export function getApiV2PackageTypesQueryOptions(
  options?: Parameters<typeof client.api.v2.PackageTypes.get>[0],
) {
  return {
    queryKey: getApiV2PackageTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.PackageTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PackageTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PackageTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PackageTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PackageTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.PackageTypes.get({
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

export function getPostApiV2PackageTypesMutationKey() {
  return ['api', '/api/v2/PackageTypes', 'POST'] as const
}

export function getPostApiV2PackageTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PackageTypes.post>[0]
      options?: Parameters<typeof client.api.v2.PackageTypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackageTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PackageTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.PackageTypes.post>[0]
            options?: Parameters<typeof client.api.v2.PackageTypes.post>[1]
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
  const mutationDefaults = getPostApiV2PackageTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PackageTypesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
) {
  return ['api', '/api/v2/PackageTypes/{ID}', toValue(params)] as const
}

export function getApiV2PackageTypesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PackageTypesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .PackageTypes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PackageTypesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PackageTypesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PackageTypesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .PackageTypes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2PackageTypesIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{ID}', 'PUT'] as const
}

export function getPutApiV2PackageTypesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PackageTypesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['put']>[1]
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
  const mutationDefaults = getPutApiV2PackageTypesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PackageTypesIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2PackageTypesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackageTypesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .PackageTypes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackageTypesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.PackageTypes>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2PackageTypesIDMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV2PackageTypesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{id}/Users/{userID}', 'POST'] as const
}

export function getPostApiV2PackageTypesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackageTypesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .PackageTypes(toValue(params))
        .Users(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PackageTypesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['post']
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
  const mutationDefaults = getPostApiV2PackageTypesIdUsersUserIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PackageTypesIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/PackageTypes/{id}/Users/{userID}', 'DELETE'] as const
}

export function getDeleteApiV2PackageTypesIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackageTypesIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .PackageTypes(toValue(params))
        .Users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackageTypesIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PackageTypes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.PackageTypes>['Users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.PackageTypes>['Users']>['delete']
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
  const mutationDefaults = getDeleteApiV2PackageTypesIdUsersUserIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PackageTypetoBundlesQueryKey(
  options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PackageTypetoBundles', keyArgs] as const
}

export function getApiV2PackageTypetoBundlesQueryOptions(
  options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0],
) {
  return {
    queryKey: getApiV2PackageTypetoBundlesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PackageTypetoBundles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PackageTypetoBundlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PackageTypetoBundles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PackageTypetoBundlesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.PackageTypetoBundles.get({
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

export function getPutApiV2PackageTypetoBundlesMutationKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'PUT'] as const
}

export function getPutApiV2PackageTypetoBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[0]
      options?: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PackageTypetoBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[0]
            options?: Parameters<typeof client.api.v2.PackageTypetoBundles.put>[1]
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
  const mutationDefaults = getPutApiV2PackageTypetoBundlesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2PackageTypetoBundlesMutationKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'POST'] as const
}

export function getPostApiV2PackageTypetoBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[0]
      options?: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackageTypetoBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[0]
            options?: Parameters<typeof client.api.v2.PackageTypetoBundles.post>[1]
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
  const mutationDefaults = getPostApiV2PackageTypetoBundlesMutationOptions<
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

export function getDeleteApiV2PackageTypetoBundlesMutationKey() {
  return ['api', '/api/v2/PackageTypetoBundles', 'DELETE'] as const
}

export function getDeleteApiV2PackageTypetoBundlesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[0]
      options: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackageTypetoBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PackageTypetoBundles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackageTypetoBundles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PackageTypetoBundles.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[0]
            options: Parameters<typeof client.api.v2.PackageTypetoBundles.delete>[1]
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
  const mutationDefaults = getDeleteApiV2PackageTypetoBundlesMutationOptions<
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

export function getApiV2PackagesQueryKey(
  options?: Parameters<typeof client.api.v2.Packages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Packages', keyArgs] as const
}

export function getApiV2PackagesQueryOptions(
  options?: Parameters<typeof client.api.v2.Packages.get>[0],
) {
  return {
    queryKey: getApiV2PackagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Packages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Packages.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2PackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PackagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Packages.get({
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

export function getPostApiV2PackagesMutationKey() {
  return ['api', '/api/v2/Packages', 'POST'] as const
}

export function getPostApiV2PackagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Packages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Packages.post>[0]
      options?: Parameters<typeof client.api.v2.Packages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Packages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Packages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Packages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Packages.post>[0]
            options?: Parameters<typeof client.api.v2.Packages.post>[1]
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
  const mutationDefaults = getPostApiV2PackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PackagesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Packages>[0]>,
) {
  return ['api', '/api/v2/Packages/{ID}', toValue(params)] as const
}

export function getApiV2PackagesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Packages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Packages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PackagesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Packages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PackagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Packages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PackagesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Packages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PackagesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Packages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2PackagesIDMutationKey() {
  return ['api', '/api/v2/Packages/{ID}', 'PUT'] as const
}

export function getPutApiV2PackagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Packages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PackagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Packages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Packages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Packages>['put']>[1]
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
  const mutationDefaults = getPutApiV2PackagesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PackagesIDMutationKey() {
  return ['api', '/api/v2/Packages/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2PackagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Packages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PackagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Packages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Packages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Packages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Packages>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2PackagesIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PermissionsQueryKey(
  options?: Parameters<typeof client.api.v2.Permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Permissions', keyArgs] as const
}

export function getApiV2PermissionsQueryOptions(
  options?: Parameters<typeof client.api.v2.Permissions.get>[0],
) {
  return {
    queryKey: getApiV2PermissionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Permissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Permissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Permissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PermissionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Permissions.get({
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

export function getPostApiV2PermissionsMutationKey() {
  return ['api', '/api/v2/Permissions', 'POST'] as const
}

export function getPostApiV2PermissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Permissions.post>[0]
      options?: Parameters<typeof client.api.v2.Permissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Permissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Permissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Permissions.post>[0]
            options?: Parameters<typeof client.api.v2.Permissions.post>[1]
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
  const mutationDefaults = getPostApiV2PermissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PermissionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Permissions>[0]>,
) {
  return ['api', '/api/v2/Permissions/{id}', toValue(params)] as const
}

export function getApiV2PermissionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Permissions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PermissionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Permissions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PermissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Permissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PermissionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PermissionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Permissions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2PermissionsIdMutationKey() {
  return ['api', '/api/v2/Permissions/{id}', 'PUT'] as const
}

export function getPutApiV2PermissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Permissions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2PermissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Permissions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Permissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['put']>[1]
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
  const mutationDefaults = getPutApiV2PermissionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PermissionsIdMutationKey() {
  return ['api', '/api/v2/Permissions/{id}', 'DELETE'] as const
}

export function getDeleteApiV2PermissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Permissions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PermissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Permissions(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PermissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Permissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Permissions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Permissions>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2PermissionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2PriorityPackagesQueryKey(
  options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/PriorityPackages', keyArgs] as const
}

export function getApiV2PriorityPackagesQueryOptions(
  options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0],
) {
  return {
    queryKey: getApiV2PriorityPackagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.PriorityPackages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PriorityPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PriorityPackages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PriorityPackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.PriorityPackages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PriorityPackagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.PriorityPackages.get({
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

export function getPostApiV2PriorityPackagesMutationKey() {
  return ['api', '/api/v2/PriorityPackages', 'POST'] as const
}

export function getPostApiV2PriorityPackagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.PriorityPackages.post>[0]
      options?: Parameters<typeof client.api.v2.PriorityPackages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PriorityPackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.PriorityPackages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PriorityPackages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.PriorityPackages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.PriorityPackages.post>[0]
            options?: Parameters<typeof client.api.v2.PriorityPackages.post>[1]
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
  const mutationDefaults = getPostApiV2PriorityPackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PriorityPackagesIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PriorityPackages>[0]>,
) {
  return ['api', '/api/v2/PriorityPackages/{ID}', toValue(params)] as const
}

export function getApiV2PriorityPackagesIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PriorityPackages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PriorityPackagesIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .PriorityPackages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PriorityPackagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PriorityPackages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PriorityPackagesIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PriorityPackagesIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .PriorityPackages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV2PriorityPackagesIDMutationKey() {
  return ['api', '/api/v2/PriorityPackages/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2PriorityPackagesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PriorityPackages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PriorityPackagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .PriorityPackages(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PriorityPackagesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.PriorityPackages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.PriorityPackages>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2PriorityPackagesIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2ReleasesQueryKey(
  options?: Parameters<typeof client.api.v2.Releases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Releases', keyArgs] as const
}

export function getApiV2ReleasesQueryOptions(
  options?: Parameters<typeof client.api.v2.Releases.get>[0],
) {
  return {
    queryKey: getApiV2ReleasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Releases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Releases<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Releases.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2ReleasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReleasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Releases.get({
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

export function getPostApiV2ReleasesMutationKey() {
  return ['api', '/api/v2/Releases', 'POST'] as const
}

export function getPostApiV2ReleasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Releases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Releases.post>[0]
      options?: Parameters<typeof client.api.v2.Releases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Releases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Releases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Releases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Releases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Releases.post>[0]
            options?: Parameters<typeof client.api.v2.Releases.post>[1]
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
  const mutationDefaults = getPostApiV2ReleasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ReleasesReleaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
) {
  return ['api', '/api/v2/Releases/{ReleaseId}', toValue(params)] as const
}

export function getApiV2ReleasesReleaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Releases>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ReleasesReleaseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Releases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReleasesReleaseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReleasesReleaseIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Releases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ReleasesReleaseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Releases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2ReleasesReleaseIdBundleBundleIdMutationKey() {
  return ['api', '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}', 'POST'] as const
}

export function getPostApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ReleasesReleaseIdBundleBundleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Releases(toValue(params))
        .Bundle(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2ReleasesReleaseIdBundleBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['post']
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
  const mutationDefaults = getPostApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationKey() {
  return ['api', '/api/v2/Releases/{ReleaseId}/Bundle/{BundleId}', 'DELETE'] as const
}

export function getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Releases(toValue(params))
        .Bundle(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ReleasesReleaseIdBundleBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.Releases>['Bundle']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.Releases>['Bundle']>['delete']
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
  const mutationDefaults = getDeleteApiV2ReleasesReleaseIdBundleBundleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2ReleasesReleaseIdMutationKey() {
  return ['api', '/api/v2/Releases/{releaseId}', 'PUT'] as const
}

export function getPutApiV2ReleasesReleaseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ReleasesReleaseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Releases(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ReleasesReleaseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Releases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Releases>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Releases>['put']>[1]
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
  const mutationDefaults = getPutApiV2ReleasesReleaseIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2ReportingBundleStatusSummaryQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/BundleStatusSummary', keyArgs] as const
}

export function getApiV2ReportingBundleStatusSummaryQueryOptions(
  options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0],
) {
  return {
    queryKey: getApiV2ReportingBundleStatusSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.BundleStatusSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingBundleStatusSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.BundleStatusSummary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingBundleStatusSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.BundleStatusSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingBundleStatusSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.BundleStatusSummary.get({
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

export function getApiV2ReportingBundlesInUpdateGroupQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/BundlesInUpdateGroup', keyArgs] as const
}

export function getApiV2ReportingBundlesInUpdateGroupQueryOptions(
  options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0],
) {
  return {
    queryKey: getApiV2ReportingBundlesInUpdateGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.BundlesInUpdateGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingBundlesInUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingBundlesInUpdateGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.BundlesInUpdateGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingBundlesInUpdateGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.BundlesInUpdateGroup.get({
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

export function getApiV2ReportingClientInfoQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/ClientInfo', keyArgs] as const
}

export function getApiV2ReportingClientInfoQueryOptions(
  options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0],
) {
  return {
    queryKey: getApiV2ReportingClientInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.ClientInfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingClientInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.ClientInfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingClientInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.ClientInfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingClientInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.ClientInfo.get({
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

export function getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/CurrentPackagesInUpdateGroup', keyArgs] as const
}

export function getApiV2ReportingCurrentPackagesInUpdateGroupQueryOptions(
  options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0],
) {
  return {
    queryKey: getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingCurrentPackagesInUpdateGroup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingCurrentPackagesInUpdateGroupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.CurrentPackagesInUpdateGroup.get({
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

export function getApiV2ReportingGetClientQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/GetClient', keyArgs] as const
}

export function getApiV2ReportingGetClientQueryOptions(
  options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0],
) {
  return {
    queryKey: getApiV2ReportingGetClientQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.GetClient.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingGetClient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.GetClient.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingGetClientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.GetClient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingGetClientQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.GetClient.get({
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

export function getApiV2ReportingGetSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/GetSubscriptions', keyArgs] as const
}

export function getApiV2ReportingGetSubscriptionsQueryOptions(
  options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0],
) {
  return {
    queryKey: getApiV2ReportingGetSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.GetSubscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingGetSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.GetSubscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingGetSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.GetSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingGetSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.GetSubscriptions.get({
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

export function getApiV2ReportingPackageStatusSummaryQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/PackageStatusSummary', keyArgs] as const
}

export function getApiV2ReportingPackageStatusSummaryQueryOptions(
  options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0],
) {
  return {
    queryKey: getApiV2ReportingPackageStatusSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.PackageStatusSummary.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingPackageStatusSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.PackageStatusSummary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingPackageStatusSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.PackageStatusSummary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingPackageStatusSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.PackageStatusSummary.get({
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

export function getApiV2ReportingRegisteredClientsQueryKey(
  options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/RegisteredClients', keyArgs] as const
}

export function getApiV2ReportingRegisteredClientsQueryOptions(
  options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0],
) {
  return {
    queryKey: getApiV2ReportingRegisteredClientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.RegisteredClients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingRegisteredClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.RegisteredClients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingRegisteredClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.RegisteredClients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingRegisteredClientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.RegisteredClients.get({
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

export function getApiV2ReportingUpdateGroupsQueryKey(
  options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/UpdateGroups', keyArgs] as const
}

export function getApiV2ReportingUpdateGroupsQueryOptions(
  options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0],
) {
  return {
    queryKey: getApiV2ReportingUpdateGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.UpdateGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingUpdateGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateGroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingUpdateGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Reporting.UpdateGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingUpdateGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.UpdateGroups.get({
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

export function getApiV2ReportingUpdateMetricsQueryKey(
  options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Reporting/UpdateMetrics', keyArgs] as const
}

export function getApiV2ReportingUpdateMetricsQueryOptions(
  options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0],
) {
  return {
    queryKey: getApiV2ReportingUpdateMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Reporting.UpdateMetrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ReportingUpdateMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Reporting.UpdateMetrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ReportingUpdateMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.Reporting.UpdateMetrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ReportingUpdateMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Reporting.UpdateMetrics.get({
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

export function getApiV2RolesQueryKey(options?: Parameters<typeof client.api.v2.Roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles', keyArgs] as const
}

export function getApiV2RolesQueryOptions(options?: Parameters<typeof client.api.v2.Roles.get>[0]) {
  return {
    queryKey: getApiV2RolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Roles<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Roles.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2RolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2RolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Roles.get({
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

export function getPostApiV2RolesMutationKey() {
  return ['api', '/api/v2/Roles', 'POST'] as const
}

export function getPostApiV2RolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Roles.post>[0]
      options?: Parameters<typeof client.api.v2.Roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2RolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Roles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Roles.post>[0]
            options?: Parameters<typeof client.api.v2.Roles.post>[1]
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
  const mutationDefaults = getPostApiV2RolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RolesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
) {
  return ['api', '/api/v2/Roles/{id}', toValue(params)] as const
}

export function getApiV2RolesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2RolesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2RolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2RolesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2RolesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2RolesIdMutationKey() {
  return ['api', '/api/v2/Roles/{id}', 'PUT'] as const
}

export function getPutApiV2RolesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2RolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['put']>[1]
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
  const mutationDefaults = getPutApiV2RolesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2RolesIdMutationKey() {
  return ['api', '/api/v2/Roles/{id}', 'DELETE'] as const
}

export function getDeleteApiV2RolesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2RolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2RolesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2RolesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2RolesIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles/{id}/Permissions', toValue(params), keyArgs] as const
}

export function getApiV2RolesIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2RolesIdPermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Roles(toValue(params))
        .Permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2RolesIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2RolesIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2RolesIdPermissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Roles(toValue(params))
          .Permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2RolesIdPermissionsMutationKey() {
  return ['api', '/api/v2/Roles/{id}/Permissions', 'PUT'] as const
}

export function getPutApiV2RolesIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2RolesIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .Roles(toValue(params))
        .Permissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2RolesIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Permissions']['put']>[1]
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
  const mutationDefaults = getPutApiV2RolesIdPermissionsMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2RolesIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Roles/{id}/Users', toValue(params), keyArgs] as const
}

export function getApiV2RolesIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2RolesIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Roles(toValue(params))
        .Users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2RolesIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2RolesIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2RolesIdUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Roles(toValue(params))
          .Users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2RolesIdUsersMutationKey() {
  return ['api', '/api/v2/Roles/{id}/Users', 'PUT'] as const
}

export function getPutApiV2RolesIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2RolesIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Roles(toValue(params)).Users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2RolesIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Roles>['Users']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Roles>['Users']['put']>[1]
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
  const mutationDefaults = getPutApiV2RolesIdUsersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2StringDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringDefinitions', keyArgs] as const
}

export function getApiV2StringDefinitionsQueryOptions(
  options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0],
) {
  return {
    queryKey: getApiV2StringDefinitionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.StringDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StringDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.StringDefinitions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StringDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.StringDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StringDefinitionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.StringDefinitions.get({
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

export function getPutApiV2StringDefinitionsBatchMutationKey() {
  return ['api', '/api/v2/StringDefinitions/Batch', 'PUT'] as const
}

export function getPutApiV2StringDefinitionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StringDefinitionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.StringDefinitions.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StringDefinitionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.put>[1]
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
  const mutationDefaults = getPutApiV2StringDefinitionsBatchMutationOptions<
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

export function getPostApiV2StringDefinitionsBatchMutationKey() {
  return ['api', '/api/v2/StringDefinitions/Batch', 'POST'] as const
}

export function getPostApiV2StringDefinitionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[0]
      options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2StringDefinitionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.StringDefinitions.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2StringDefinitionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.StringDefinitions.Batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[0]
            options?: Parameters<typeof client.api.v2.StringDefinitions.Batch.post>[1]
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
  const mutationDefaults = getPostApiV2StringDefinitionsBatchMutationOptions<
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

export function getApiV2StringDefinitionsIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringDefinitions/{ID}', toValue(params), keyArgs] as const
}

export function getApiV2StringDefinitionsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2StringDefinitionsIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .StringDefinitions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StringDefinitionsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringDefinitions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.StringDefinitions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StringDefinitionsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.StringDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2StringDefinitionsIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .StringDefinitions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2StringTranslationsQueryKey(
  options?: Parameters<typeof client.api.v2.StringTranslations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/StringTranslations', keyArgs] as const
}

export function getApiV2StringTranslationsQueryOptions(
  options?: Parameters<typeof client.api.v2.StringTranslations.get>[0],
) {
  return {
    queryKey: getApiV2StringTranslationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.StringTranslations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StringTranslations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.StringTranslations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StringTranslationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.StringTranslations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StringTranslationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.StringTranslations.get({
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

export function getPutApiV2StringTranslationsBatchMutationKey() {
  return ['api', '/api/v2/StringTranslations/Batch', 'PUT'] as const
}

export function getPutApiV2StringTranslationsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StringTranslationsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.StringTranslations.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StringTranslationsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.StringTranslations.Batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.StringTranslations.Batch.put>[1]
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
  const mutationDefaults = getPutApiV2StringTranslationsBatchMutationOptions<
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

export function getApiV2StringTranslationsStringIdLanguageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringTranslations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0]>,
) {
  return [
    'api',
    '/api/v2/StringTranslations/{stringId}/{languageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV2StringTranslationsStringIdLanguageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringTranslations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2StringTranslationsStringIdLanguageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .StringTranslations(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StringTranslationsStringIdLanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringTranslations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StringTranslationsStringIdLanguageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2StringTranslationsStringIdLanguageIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .StringTranslations(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2StringTranslationsStringIdLanguageIdMutationKey() {
  return ['api', '/api/v2/StringTranslations/{stringId}/{languageId}', 'PUT'] as const
}

export function getPutApiV2StringTranslationsStringIdLanguageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringTranslations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StringTranslationsStringIdLanguageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .StringTranslations(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StringTranslationsStringIdLanguageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.StringTranslations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.StringTranslations>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.StringTranslations>>['put']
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
  const mutationDefaults = getPutApiV2StringTranslationsStringIdLanguageIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationKeysQueryKey(
  options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationKeys', keyArgs] as const
}

export function getApiV2TranslationKeysQueryOptions(
  options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0],
) {
  return {
    queryKey: getApiV2TranslationKeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.TranslationKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationKeys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2TranslationKeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.TranslationKeys.get({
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

export function getPostApiV2TranslationKeysMutationKey() {
  return ['api', '/api/v2/TranslationKeys', 'POST'] as const
}

export function getPostApiV2TranslationKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.TranslationKeys.post>[0]
      options?: Parameters<typeof client.api.v2.TranslationKeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationKeys.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.TranslationKeys.post>[0]
            options?: Parameters<typeof client.api.v2.TranslationKeys.post>[1]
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
  const mutationDefaults = getPostApiV2TranslationKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationKeysIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationKeys>[0]>,
) {
  return ['api', '/api/v2/TranslationKeys/{ID}', toValue(params)] as const
}

export function getApiV2TranslationKeysIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationKeys>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TranslationKeysIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .TranslationKeys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationKeysID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationKeys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationKeysIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TranslationKeysIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .TranslationKeys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2TranslationKeysIDMutationKey() {
  return ['api', '/api/v2/TranslationKeys/{ID}', 'PUT'] as const
}

export function getPutApiV2TranslationKeysIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationKeys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationKeysIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationKeys(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationKeysID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationKeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationKeys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.TranslationKeys>['put']>[1]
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
  const mutationDefaults = getPutApiV2TranslationKeysIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2TranslationRequestsQueryKey(
  options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationRequests', keyArgs] as const
}

export function getApiV2TranslationRequestsQueryOptions(
  options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0],
) {
  return {
    queryKey: getApiV2TranslationRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.TranslationRequests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationRequests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationRequests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2TranslationRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.TranslationRequests.get({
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

export function getPostApiV2TranslationRequestsMutationKey() {
  return ['api', '/api/v2/TranslationRequests', 'POST'] as const
}

export function getPostApiV2TranslationRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.TranslationRequests.post>[0]
      options?: Parameters<typeof client.api.v2.TranslationRequests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationRequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationRequests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.TranslationRequests.post>[0]
            options?: Parameters<typeof client.api.v2.TranslationRequests.post>[1]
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
  const mutationDefaults = getPostApiV2TranslationRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationRequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationRequests>[0]>,
) {
  return ['api', '/api/v2/TranslationRequests/{Id}', toValue(params)] as const
}

export function getApiV2TranslationRequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationRequests>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TranslationRequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .TranslationRequests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationRequests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationRequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TranslationRequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .TranslationRequests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2TranslationRequestsIdMutationKey() {
  return ['api', '/api/v2/TranslationRequests/{Id}', 'PUT'] as const
}

export function getPutApiV2TranslationRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationRequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationRequests(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationRequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['put']>[1]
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
  const mutationDefaults = getPutApiV2TranslationRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV2TranslationRequestsIdStringsMutationKey() {
  return ['api', '/api/v2/TranslationRequests/{Id}/Strings', 'PUT'] as const
}

export function getPutApiV2TranslationRequestsIdStringsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationRequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationRequestsIdStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationRequests(toValue(params))
        .Strings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationRequestsIdStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationRequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationRequests>['Strings']['put']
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
  const mutationDefaults = getPutApiV2TranslationRequestsIdStringsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2TranslationSetAttributesBatchMutationKey() {
  return ['api', '/api/v2/TranslationSetAttributes/Batch', 'PUT'] as const
}

export function getPutApiV2TranslationSetAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.TranslationSetAttributes.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetAttributesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationSetAttributes.Batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.TranslationSetAttributes.Batch.put>[1]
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
  const mutationDefaults = getPutApiV2TranslationSetAttributesBatchMutationOptions<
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

export function getPutApiV2TranslationSetAttributesIDMutationKey() {
  return ['api', '/api/v2/TranslationSetAttributes/{ID}', 'PUT'] as const
}

export function getPutApiV2TranslationSetAttributesIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSetAttributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetAttributesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSetAttributes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetAttributesID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSetAttributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSetAttributes>['put']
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
  const mutationDefaults = getPutApiV2TranslationSetAttributesIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2TranslationSetAttributesIDMutationKey() {
  return ['api', '/api/v2/TranslationSetAttributes/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2TranslationSetAttributesIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSetAttributes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2TranslationSetAttributesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSetAttributes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2TranslationSetAttributesID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSetAttributes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSetAttributes>['delete']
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
  const mutationDefaults = getDeleteApiV2TranslationSetAttributesIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationSetsQueryKey(
  options?: Parameters<typeof client.api.v2.TranslationSets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets', keyArgs] as const
}

export function getApiV2TranslationSetsQueryOptions(
  options?: Parameters<typeof client.api.v2.TranslationSets.get>[0],
) {
  return {
    queryKey: getApiV2TranslationSetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.TranslationSets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationSets<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.TranslationSets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.TranslationSets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2TranslationSetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.TranslationSets.get({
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

export function getApiV2TranslationSetsIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}', toValue(params), keyArgs] as const
}

export function getApiV2TranslationSetsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TranslationSetsIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationSetsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationSetsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TranslationSetsIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .TranslationSets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2TranslationSetsIDMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}', 'PUT'] as const
}

export function getPutApiV2TranslationSetsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['put']>[1]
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
  const mutationDefaults = getPutApiV2TranslationSetsIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2TranslationSetsIDAttributesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes', toValue(params), keyArgs] as const
}

export function getApiV2TranslationSetsIDAttributesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TranslationSetsIDAttributesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .Attributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationSetsIDAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationSetsIDAttributesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TranslationSetsIDAttributesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .TranslationSets(toValue(params))
          .Attributes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2TranslationSetsIDAttributesMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes', 'POST'] as const
}

export function getPostApiV2TranslationSetsIDAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationSetsIDAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .Attributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationSetsIDAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['post']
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
  const mutationDefaults = getPostApiV2TranslationSetsIDAttributesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV2TranslationSetsIDAttributesBatchMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Attributes/Batch', 'POST'] as const
}

export function getPostApiV2TranslationSetsIDAttributesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2TranslationSetsIDAttributesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .Attributes.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2TranslationSetsIDAttributesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Attributes']['Batch']['post']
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
  const mutationDefaults = getPostApiV2TranslationSetsIDAttributesBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2TranslationSetsIDSourceStringsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/SourceStrings', toValue(params), keyArgs] as const
}

export function getApiV2TranslationSetsIDSourceStringsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TranslationSetsIDSourceStringsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .SourceStrings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationSetsIDSourceStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationSetsIDSourceStringsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.TranslationSets>['SourceStrings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2TranslationSetsIDSourceStringsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .TranslationSets(toValue(params))
          .SourceStrings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2TranslationSetsIDStatisticsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
) {
  return ['api', '/api/v2/TranslationSets/{ID}/Statistics', toValue(params)] as const
}

export function getApiV2TranslationSetsIDStatisticsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TranslationSetsIDStatisticsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .Statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationSetsIDStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationSetsIDStatisticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TranslationSetsIDStatisticsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .TranslationSets(toValue(params))
          .Statistics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2TranslationSetsIDStringsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/TranslationSets/{ID}/Strings', toValue(params), keyArgs] as const
}

export function getApiV2TranslationSetsIDStringsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TranslationSetsIDStringsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .Strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TranslationSetsIDStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TranslationSetsIDStringsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TranslationSetsIDStringsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .TranslationSets(toValue(params))
          .Strings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2TranslationSetsIDStringsMutationKey() {
  return ['api', '/api/v2/TranslationSets/{ID}/Strings', 'PUT'] as const
}

export function getPutApiV2TranslationSetsIDStringsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2TranslationSetsIDStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .TranslationSets(toValue(params))
        .Strings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2TranslationSetsIDStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.TranslationSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.TranslationSets>['Strings']['put']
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
  const mutationDefaults = getPutApiV2TranslationSetsIDStringsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UpdateGroupClientRelationshipsQueryKey(
  options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroupClientRelationships', keyArgs] as const
}

export function getApiV2UpdateGroupClientRelationshipsQueryOptions(
  options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0],
) {
  return {
    queryKey: getApiV2UpdateGroupClientRelationshipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.UpdateGroupClientRelationships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateGroupClientRelationships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateGroupClientRelationshipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UpdateGroupClientRelationshipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.UpdateGroupClientRelationships.get({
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

export function getPutApiV2UpdateGroupClientRelationshipsMutationKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships', 'PUT'] as const
}

export function getPutApiV2UpdateGroupClientRelationshipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[0]
      options: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupClientRelationshipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupClientRelationships.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[0]
            options: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.put>[1]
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
  const mutationDefaults = getPutApiV2UpdateGroupClientRelationshipsMutationOptions<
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

export function getPostApiV2UpdateGroupClientRelationshipsMutationKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships', 'POST'] as const
}

export function getPostApiV2UpdateGroupClientRelationshipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupClientRelationshipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupClientRelationships.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupClientRelationships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupClientRelationships.post>[1]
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
  const mutationDefaults = getPostApiV2UpdateGroupClientRelationshipsMutationOptions<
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

export function getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0]>,
) {
  return [
    'api',
    '/api/v2/UpdateGroupClientRelationships/{RelationshipID}',
    toValue(params),
  ] as const
}

export function getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .UpdateGroupClientRelationships(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateGroupClientRelationshipsRelationshipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2UpdateGroupClientRelationshipsRelationshipIDQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .UpdateGroupClientRelationships(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationKey() {
  return ['api', '/api/v2/UpdateGroupClientRelationships/{RelationshipID}', 'PUT'] as const
}

export function getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupClientRelationships(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupClientRelationshipsRelationshipID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupClientRelationships>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupClientRelationships>['put']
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
  const mutationDefaults = getPutApiV2UpdateGroupClientRelationshipsRelationshipIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UpdateGroupSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroupSubscriptions', keyArgs] as const
}

export function getApiV2UpdateGroupSubscriptionsQueryOptions(
  options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0],
) {
  return {
    queryKey: getApiV2UpdateGroupSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateGroupSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateGroupSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UpdateGroupSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.UpdateGroupSubscriptions.get({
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

export function getPostApiV2UpdateGroupSubscriptionsMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions', 'POST'] as const
}

export function getPostApiV2UpdateGroupSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.post>[1]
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
  const mutationDefaults = getPostApiV2UpdateGroupSubscriptionsMutationOptions<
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

export function getPutApiV2UpdateGroupSubscriptionsBatchMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/Batch', 'PUT'] as const
}

export function getPutApiV2UpdateGroupSubscriptionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupSubscriptionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.Batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupSubscriptionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.put>[1]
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
  const mutationDefaults = getPutApiV2UpdateGroupSubscriptionsBatchMutationOptions<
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

export function getPostApiV2UpdateGroupSubscriptionsBatchMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/Batch', 'POST'] as const
}

export function getPostApiV2UpdateGroupSubscriptionsBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupSubscriptionsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroupSubscriptions.Batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupSubscriptionsBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroupSubscriptions.Batch.post>[1]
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
  const mutationDefaults = getPostApiV2UpdateGroupSubscriptionsBatchMutationOptions<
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

export function getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]>,
) {
  return [
    'api',
    '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}',
    toValue(params),
  ] as const
}

export function getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .UpdateGroupSubscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .UpdateGroupSubscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', 'PUT'] as const
}

export function getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupSubscriptions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['put']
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
  const mutationDefaults =
    getPutApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey() {
  return ['api', '/api/v2/UpdateGroupSubscriptions/{UpdateGroupSubscriptionID}', 'DELETE'] as const
}

export function getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroupSubscriptions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroupSubscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UpdateGroupSubscriptions>['delete']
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
  const mutationDefaults =
    getDeleteApiV2UpdateGroupSubscriptionsUpdateGroupSubscriptionIDMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UpdateGroupsQueryKey(
  options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroups', keyArgs] as const
}

export function getApiV2UpdateGroupsQueryOptions(
  options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0],
) {
  return {
    queryKey: getApiV2UpdateGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.UpdateGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UpdateGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UpdateGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.UpdateGroups.get({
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

export function getPostApiV2UpdateGroupsMutationKey() {
  return ['api', '/api/v2/UpdateGroups', 'POST'] as const
}

export function getPostApiV2UpdateGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UpdateGroups.post>[0]
      options?: Parameters<typeof client.api.v2.UpdateGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateGroups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.UpdateGroups.post>[0]
            options?: Parameters<typeof client.api.v2.UpdateGroups.post>[1]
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
  const mutationDefaults = getPostApiV2UpdateGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UpdateGroupsIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
) {
  return ['api', '/api/v2/UpdateGroups/{ID}', toValue(params)] as const
}

export function getApiV2UpdateGroupsIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UpdateGroupsIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateGroupsID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateGroupsIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2UpdateGroupsIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .UpdateGroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2UpdateGroupsIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{ID}', 'PUT'] as const
}

export function getPutApiV2UpdateGroupsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UpdateGroupsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UpdateGroups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['put']>[1]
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
  const mutationDefaults = getPutApiV2UpdateGroupsIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UpdateGroupsIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{ID}', 'DELETE'] as const
}

export function getDeleteApiV2UpdateGroupsIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UpdateGroupsIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UpdateGroupsID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2UpdateGroupsIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2UpdateGroupsIDBundlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateGroups/{ID}/Bundles', toValue(params), keyArgs] as const
}

export function getApiV2UpdateGroupsIDBundlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UpdateGroupsIDBundlesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(toValue(params))
        .Bundles.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateGroupsIDBundles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateGroupsIDBundlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Bundles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2UpdateGroupsIDBundlesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .UpdateGroups(toValue(params))
          .Bundles.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2UpdateGroupsIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{id}/Users/{userID}', 'POST'] as const
}

export function getPostApiV2UpdateGroupsIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UpdateGroupsIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(toValue(params))
        .Users(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UpdateGroupsIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['post']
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
  const mutationDefaults = getPostApiV2UpdateGroupsIdUsersUserIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UpdateGroupsIdUsersUserIDMutationKey() {
  return ['api', '/api/v2/UpdateGroups/{id}/Users/{userID}', 'DELETE'] as const
}

export function getDeleteApiV2UpdateGroupsIdUsersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UpdateGroupsIdUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UpdateGroups(toValue(params))
        .Users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UpdateGroupsIdUsersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UpdateGroups>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.UpdateGroups>['Users']>['delete']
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
  const mutationDefaults = getDeleteApiV2UpdateGroupsIdUsersUserIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UpdateSystemQueryKey(
  options: Parameters<typeof client.api.v2.UpdateSystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UpdateSystem', keyArgs] as const
}

export function getApiV2UpdateSystemQueryOptions(
  options: Parameters<typeof client.api.v2.UpdateSystem.get>[0],
) {
  return {
    queryKey: getApiV2UpdateSystemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.UpdateSystem.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UpdateSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UpdateSystem.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UpdateSystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v2.UpdateSystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UpdateSystemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.UpdateSystem.get({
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

export function getApiV2UserContentDefinitionsQueryKey(
  options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/UserContentDefinitions', keyArgs] as const
}

export function getApiV2UserContentDefinitionsQueryOptions(
  options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0],
) {
  return {
    queryKey: getApiV2UserContentDefinitionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.UserContentDefinitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UserContentDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UserContentDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.UserContentDefinitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UserContentDefinitionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.UserContentDefinitions.get({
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

export function getPostApiV2UserContentDefinitionsMutationKey() {
  return ['api', '/api/v2/UserContentDefinitions', 'POST'] as const
}

export function getPostApiV2UserContentDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.UserContentDefinitions.post>[0]
      options?: Parameters<typeof client.api.v2.UserContentDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UserContentDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.UserContentDefinitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UserContentDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.UserContentDefinitions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.UserContentDefinitions.post>[0]
            options?: Parameters<typeof client.api.v2.UserContentDefinitions.post>[1]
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
  const mutationDefaults = getPostApiV2UserContentDefinitionsMutationOptions<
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

export function getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UserContentDefinitions>[0]>,
) {
  return [
    'api',
    '/api/v2/UserContentDefinitions/{userContentDefinitionID}',
    toValue(params),
  ] as const
}

export function getApiV2UserContentDefinitionsUserContentDefinitionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UserContentDefinitions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .UserContentDefinitions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UserContentDefinitionsUserContentDefinitionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UserContentDefinitions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2UserContentDefinitionsUserContentDefinitionIDQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .UserContentDefinitions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationKey() {
  return ['api', '/api/v2/UserContentDefinitions/{userContentDefinitionID}', 'DELETE'] as const
}

export function getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UserContentDefinitions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .UserContentDefinitions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UserContentDefinitionsUserContentDefinitionID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.UserContentDefinitions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.UserContentDefinitions>['delete']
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
  const mutationDefaults =
    getDeleteApiV2UserContentDefinitionsUserContentDefinitionIDMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersQueryKey(options?: Parameters<typeof client.api.v2.Users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users', keyArgs] as const
}

export function getApiV2UsersQueryOptions(options?: Parameters<typeof client.api.v2.Users.get>[0]) {
  return {
    queryKey: getApiV2UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Users.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Users.get({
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

export function getPostApiV2UsersMutationKey() {
  return ['api', '/api/v2/Users', 'POST'] as const
}

export function getPostApiV2UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Users.post>[0]
      options?: Parameters<typeof client.api.v2.Users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Users.post>[0]
            options?: Parameters<typeof client.api.v2.Users.post>[1]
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
  const mutationDefaults = getPostApiV2UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersCurrentQueryKey() {
  return ['api', '/api/v2/Users/Current'] as const
}

export function getApiV2UsersCurrentQueryOptions(
  options?: Parameters<typeof client.api.v2.Users.Current.get>[0],
) {
  return {
    queryKey: getApiV2UsersCurrentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Users.Current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UsersCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Users.Current.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UsersCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UsersCurrentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Users.Current.get({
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

export function getPutApiV2UsersCurrentMutationKey() {
  return ['api', '/api/v2/Users/Current', 'PUT'] as const
}

export function getPutApiV2UsersCurrentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Users.Current.put>[0]
      options?: Parameters<typeof client.api.v2.Users.Current.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UsersCurrentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users.Current.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UsersCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Users.Current.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Users.Current.put>[0]
            options?: Parameters<typeof client.api.v2.Users.Current.put>[1]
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
  const mutationDefaults = getPutApiV2UsersCurrentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersCurrentPermissionsQueryKey(
  options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/Current/Permissions', keyArgs] as const
}

export function getApiV2UsersCurrentPermissionsQueryOptions(
  options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0],
) {
  return {
    queryKey: getApiV2UsersCurrentPermissionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Users.Current.Permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UsersCurrentPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Users.Current.Permissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UsersCurrentPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.Permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UsersCurrentPermissionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Users.Current.Permissions.get({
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

export function getApiV2UsersCurrentRolesQueryKey(
  options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/Current/Roles', keyArgs] as const
}

export function getApiV2UsersCurrentRolesQueryOptions(
  options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0],
) {
  return {
    queryKey: getApiV2UsersCurrentRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Users.Current.Roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UsersCurrentRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.Users.Current.Roles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UsersCurrentRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Users.Current.Roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2UsersCurrentRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Users.Current.Roles.get({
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

export function getApiV2UsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
) {
  return ['api', '/api/v2/Users/{id}', toValue(params)] as const
}

export function getApiV2UsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2UsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2UsersIdMutationKey() {
  return ['api', '/api/v2/Users/{id}', 'PUT'] as const
}

export function getPutApiV2UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Users>['put']>[1]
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
  const mutationDefaults = getPutApiV2UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UsersIdMutationKey() {
  return ['api', '/api/v2/Users/{id}', 'DELETE'] as const
}

export function getDeleteApiV2UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Users>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/{id}/Permissions', toValue(params), keyArgs] as const
}

export function getApiV2UsersIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UsersIdPermissionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Users(toValue(params))
        .Permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UsersIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UsersIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2UsersIdPermissionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Users(toValue(params))
          .Permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2UsersIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Users/{id}/Roles', toValue(params), keyArgs] as const
}

export function getApiV2UsersIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2UsersIdRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Users(toValue(params))
        .Roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2UsersIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2UsersIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2UsersIdRolesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Users(toValue(params))
          .Roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2UsersIdRolesMutationKey() {
  return ['api', '/api/v2/Users/{id}/Roles', 'PUT'] as const
}

export function getPutApiV2UsersIdRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2UsersIdRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Users(toValue(params)).Roles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2UsersIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Users>['Roles']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Users>['Roles']['put']>[1]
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
  const mutationDefaults = getPutApiV2UsersIdRolesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2VoucherHistoryQueryKey(
  options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/VoucherHistory', keyArgs] as const
}

export function getApiV2VoucherHistoryQueryOptions(
  options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0],
) {
  return {
    queryKey: getApiV2VoucherHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.VoucherHistory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2VoucherHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.VoucherHistory.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2VoucherHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.VoucherHistory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2VoucherHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.VoucherHistory.get({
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

export function getApiV2VouchersQueryKey(
  options?: Parameters<typeof client.api.v2.Vouchers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers', keyArgs] as const
}

export function getApiV2VouchersQueryOptions(
  options?: Parameters<typeof client.api.v2.Vouchers.get>[0],
) {
  return {
    queryKey: getApiV2VouchersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.Vouchers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Vouchers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2VouchersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.Vouchers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2VouchersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.Vouchers.get({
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

export function getPostApiV2VouchersMutationKey() {
  return ['api', '/api/v2/Vouchers', 'POST'] as const
}

export function getPostApiV2VouchersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.Vouchers.post>[0]
      options?: Parameters<typeof client.api.v2.Vouchers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2VouchersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Vouchers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Vouchers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.Vouchers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.Vouchers.post>[0]
            options?: Parameters<typeof client.api.v2.Vouchers.post>[1]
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
  const mutationDefaults = getPostApiV2VouchersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2VouchersVoucherCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers/{VoucherCode}', toValue(params), keyArgs] as const
}

export function getApiV2VouchersVoucherCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2VouchersVoucherCodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Vouchers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2VouchersVoucherCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2VouchersVoucherCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2VouchersVoucherCodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Vouchers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2VouchersVoucherCodeMutationKey() {
  return ['api', '/api/v2/Vouchers/{VoucherCode}', 'PUT'] as const
}

export function getPutApiV2VouchersVoucherCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2VouchersVoucherCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Vouchers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['put']>[1]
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
  const mutationDefaults = getPutApiV2VouchersVoucherCodeMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV2VouchersVoucherCodeMutationKey() {
  return ['api', '/api/v2/Vouchers/{VoucherCode}', 'DELETE'] as const
}

export function getDeleteApiV2VouchersVoucherCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2VouchersVoucherCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.Vouchers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2VouchersVoucherCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2VouchersVoucherCodeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2VouchersVoucherCodeVoucherHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/Vouchers/{VoucherCode}/VoucherHistory', toValue(params), keyArgs] as const
}

export function getApiV2VouchersVoucherCodeVoucherHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2VouchersVoucherCodeVoucherHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .Vouchers(toValue(params))
        .VoucherHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2VouchersVoucherCodeVoucherHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.Vouchers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2VouchersVoucherCodeVoucherHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.Vouchers>['VoucherHistory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2VouchersVoucherCodeVoucherHistoryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .Vouchers(toValue(params))
          .VoucherHistory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2ActivitiesQueryKey(
  options?: Parameters<typeof client.api.v2.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activities', keyArgs] as const
}

export function getApiV2ActivitiesQueryOptions(
  options?: Parameters<typeof client.api.v2.activities.get>[0],
) {
  return {
    queryKey: getApiV2ActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Activities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.activities.get({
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

export function getPostApiV2ActivitiesMutationKey() {
  return ['api', '/api/v2/activities', 'POST'] as const
}

export function getPostApiV2ActivitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.activities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.activities.post>[0]
      options?: Parameters<typeof client.api.v2.activities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2ActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.activities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.activities.post>[0]
            options?: Parameters<typeof client.api.v2.activities.post>[1]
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
  const mutationDefaults = getPostApiV2ActivitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ActivitiesActivityIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activities/{activityID}', toValue(params), keyArgs] as const
}

export function getApiV2ActivitiesActivityIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activities>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ActivitiesActivityIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .activities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ActivitiesActivityID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ActivitiesActivityIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ActivitiesActivityIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .activities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ActivitiesActivityIDMutationKey() {
  return ['api', '/api/v2/activities/{activityID}', 'PUT'] as const
}

export function getPutApiV2ActivitiesActivityIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ActivitiesActivityIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activities(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activities>['put']>[1]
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
  const mutationDefaults = getPutApiV2ActivitiesActivityIDMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV2ActivitiesActivityIDMutationKey() {
  return ['api', '/api/v2/activities/{activityID}', 'DELETE'] as const
}

export function getDeleteApiV2ActivitiesActivityIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2ActivitiesActivityIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activities(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2ActivitiesActivityID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activities>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activities>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2ActivitiesActivityIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ActivityRunsQueryKey(
  options?: Parameters<typeof client.api.v2.activityRuns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/activityRuns', keyArgs] as const
}

export function getApiV2ActivityRunsQueryOptions(
  options?: Parameters<typeof client.api.v2.activityRuns.get>[0],
) {
  return {
    queryKey: getApiV2ActivityRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.activityRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ActivityRuns<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.activityRuns.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ActivityRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.activityRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ActivityRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.activityRuns.get({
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

export function getApiV2ActivityRunsActivityRunIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
) {
  return ['api', '/api/v2/activityRuns/{activityRunID}', toValue(params)] as const
}

export function getApiV2ActivityRunsActivityRunIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ActivityRunsActivityRunIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .activityRuns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ActivityRunsActivityRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ActivityRunsActivityRunIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ActivityRunsActivityRunIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .activityRuns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ActivityRunsActivityRunIDMutationKey() {
  return ['api', '/api/v2/activityRuns/{activityRunID}', 'PUT'] as const
}

export function getPutApiV2ActivityRunsActivityRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ActivityRunsActivityRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.activityRuns(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ActivityRunsActivityRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['put']>[1]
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
  const mutationDefaults = getPutApiV2ActivityRunsActivityRunIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2ActivityRunsActivityRunIDStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
) {
  return ['api', '/api/v2/activityRuns/{activityRunID}/status', toValue(params)] as const
}

export function getApiV2ActivityRunsActivityRunIDStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ActivityRunsActivityRunIDStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .activityRuns(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ActivityRunsActivityRunIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ActivityRunsActivityRunIDStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ActivityRunsActivityRunIDStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .activityRuns(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2ActivityRunsActivityRunIDStatusMutationKey() {
  return ['api', '/api/v2/activityRuns/{activityRunID}/status', 'PUT'] as const
}

export function getPutApiV2ActivityRunsActivityRunIDStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2ActivityRunsActivityRunIDStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .activityRuns(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2ActivityRunsActivityRunIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.activityRuns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.activityRuns>['status']['put']>[1]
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
  const mutationDefaults = getPutApiV2ActivityRunsActivityRunIDStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AgentsQueryKey(options?: Parameters<typeof client.api.v2.agents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/agents', keyArgs] as const
}

export function getApiV2AgentsQueryOptions(
  options?: Parameters<typeof client.api.v2.agents.get>[0],
) {
  return {
    queryKey: getApiV2AgentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.agents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Agents<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.agents.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2AgentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AgentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.agents.get({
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

export function getPostApiV2AgentsMutationKey() {
  return ['api', '/api/v2/agents', 'POST'] as const
}

export function getPostApiV2AgentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.agents.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.agents.post>[0]
      options?: Parameters<typeof client.api.v2.agents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2AgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Agents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.agents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.agents.post>[0]
            options?: Parameters<typeof client.api.v2.agents.post>[1]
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
  const mutationDefaults = getPostApiV2AgentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2AgentsCurrentQueryKey() {
  return ['api', '/api/v2/agents/Current'] as const
}

export function getApiV2AgentsCurrentQueryOptions(
  options?: Parameters<typeof client.api.v2.agents.Current.get>[0],
) {
  return {
    queryKey: getApiV2AgentsCurrentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.agents.Current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AgentsCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.agents.Current.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AgentsCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.Current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AgentsCurrentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.agents.Current.get({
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

export function getApiV2AgentsCurrentActivityRunQueryKey() {
  return ['api', '/api/v2/agents/Current/ActivityRun'] as const
}

export function getApiV2AgentsCurrentActivityRunQueryOptions(
  options?: Parameters<typeof client.api.v2.agents.Current.ActivityRun.get>[0],
) {
  return {
    queryKey: getApiV2AgentsCurrentActivityRunQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.agents.Current.ActivityRun.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AgentsCurrentActivityRun<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.agents.Current.ActivityRun.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AgentsCurrentActivityRunQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.agents.Current.ActivityRun.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AgentsCurrentActivityRunQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.agents.Current.ActivityRun.get({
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

export function getApiV2AgentsAgentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
) {
  return ['api', '/api/v2/agents/{agentID}', toValue(params)] as const
}

export function getApiV2AgentsAgentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.agents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AgentsAgentIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .agents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AgentsAgentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AgentsAgentIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AgentsAgentIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .agents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2AgentsAgentIDMutationKey() {
  return ['api', '/api/v2/agents/{agentID}', 'PUT'] as const
}

export function getPutApiV2AgentsAgentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgentsAgentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['put']>[1]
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
  const mutationDefaults = getPutApiV2AgentsAgentIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2AgentsAgentIDMutationKey() {
  return ['api', '/api/v2/agents/{agentID}', 'DELETE'] as const
}

export function getDeleteApiV2AgentsAgentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2AgentsAgentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2AgentsAgentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2AgentsAgentIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2AgentsAgentIDActivityRunQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
) {
  return ['api', '/api/v2/agents/{agentID}/ActivityRun', toValue(params)] as const
}

export function getApiV2AgentsAgentIDActivityRunQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AgentsAgentIDActivityRunQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .agents(toValue(params))
        .ActivityRun.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AgentsAgentIDActivityRun<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AgentsAgentIDActivityRunQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AgentsAgentIDActivityRunQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .agents(toValue(params))
          .ActivityRun.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2AgentsAgentIDActivityRunMutationKey() {
  return ['api', '/api/v2/agents/{agentID}/ActivityRun', 'PUT'] as const
}

export function getPutApiV2AgentsAgentIDActivityRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgentsAgentIDActivityRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .agents(toValue(params))
        .ActivityRun.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgentsAgentIDActivityRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['ActivityRun']['put']>[1]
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
  const mutationDefaults = getPutApiV2AgentsAgentIDActivityRunMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV2AgentsAgentIDStatusMutationKey() {
  return ['api', '/api/v2/agents/{agentID}/Status', 'PUT'] as const
}

export function getPutApiV2AgentsAgentIDStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2AgentsAgentIDStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.agents(toValue(params)).Status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2AgentsAgentIDStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.agents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.agents>['Status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.agents>['Status']['put']>[1]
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
  const mutationDefaults = getPutApiV2AgentsAgentIDStatusMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2JobRunsQueryKey(options?: Parameters<typeof client.api.v2.jobRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobRuns', keyArgs] as const
}

export function getApiV2JobRunsQueryOptions(
  options?: Parameters<typeof client.api.v2.jobRuns.get>[0],
) {
  return {
    queryKey: getApiV2JobRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.jobRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2JobRuns<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2JobRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2JobRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.jobRuns.get({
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

export function getPostApiV2JobRunsMutationKey() {
  return ['api', '/api/v2/jobRuns', 'POST'] as const
}

export function getPostApiV2JobRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.jobRuns.post>[0]
      options?: Parameters<typeof client.api.v2.jobRuns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2JobRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2JobRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.jobRuns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.jobRuns.post>[0]
            options?: Parameters<typeof client.api.v2.jobRuns.post>[1]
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
  const mutationDefaults = getPostApiV2JobRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2JobRunsJobRunIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobRuns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobRuns/{jobRunID}', toValue(params), keyArgs] as const
}

export function getApiV2JobRunsJobRunIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobRuns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2JobRunsJobRunIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .jobRuns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2JobRunsJobRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobRuns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2JobRunsJobRunIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2JobRunsJobRunIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .jobRuns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2JobRunsJobRunIDMutationKey() {
  return ['api', '/api/v2/jobRuns/{jobRunID}', 'PUT'] as const
}

export function getPutApiV2JobRunsJobRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobRuns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2JobRunsJobRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobRuns(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobRuns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['put']>[1]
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
  const mutationDefaults = getPutApiV2JobRunsJobRunIDMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV2JobRunsJobRunIDMutationKey() {
  return ['api', '/api/v2/jobRuns/{jobRunID}', 'DELETE'] as const
}

export function getDeleteApiV2JobRunsJobRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobRuns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2JobRunsJobRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobRuns(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2JobRunsJobRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobRuns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobRuns>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobRuns>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2JobRunsJobRunIDMutationOptions<TError, TOnMutateResult>(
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

export function getApiV2JobsQueryKey(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs', keyArgs] as const
}

export function getApiV2JobsQueryOptions(options?: Parameters<typeof client.api.v2.jobs.get>[0]) {
  return {
    queryKey: getApiV2JobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Jobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2JobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2JobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.jobs.get({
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

export function getPostApiV2JobsMutationKey() {
  return ['api', '/api/v2/jobs', 'POST'] as const
}

export function getPostApiV2JobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.jobs.post>[0]
      options?: Parameters<typeof client.api.v2.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.jobs.post>[0]
            options?: Parameters<typeof client.api.v2.jobs.post>[1]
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
  const mutationDefaults = getPostApiV2JobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2JobsJobIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/jobs/{jobID}', toValue(params), keyArgs] as const
}

export function getApiV2JobsJobIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2JobsJobIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2JobsJobID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2JobsJobIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2JobsJobIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2JobsJobIDMutationKey() {
  return ['api', '/api/v2/jobs/{jobID}', 'PUT'] as const
}

export function getPutApiV2JobsJobIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2JobsJobIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobs>['put']>[1]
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
  const mutationDefaults = getPutApiV2JobsJobIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2JobsJobIDMutationKey() {
  return ['api', '/api/v2/jobs/{jobID}', 'DELETE'] as const
}

export function getDeleteApiV2JobsJobIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2JobsJobIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.jobs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2JobsJobID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.jobs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.jobs>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV2JobsJobIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2StepsQueryKey(options?: Parameters<typeof client.api.v2.steps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/steps', keyArgs] as const
}

export function getApiV2StepsQueryOptions(options?: Parameters<typeof client.api.v2.steps.get>[0]) {
  return {
    queryKey: getApiV2StepsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.steps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Steps<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.steps.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2StepsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.steps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StepsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.steps.get({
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

export function getPostApiV2StepsMutationKey() {
  return ['api', '/api/v2/steps', 'POST'] as const
}

export function getPostApiV2StepsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.steps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.steps.post>[0]
      options?: Parameters<typeof client.api.v2.steps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2StepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.steps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Steps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.steps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.steps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.steps.post>[0]
            options?: Parameters<typeof client.api.v2.steps.post>[1]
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
  const mutationDefaults = getPostApiV2StepsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2StepsStepIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.steps>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/steps/{stepID}', toValue(params), keyArgs] as const
}

export function getApiV2StepsStepIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.steps>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2StepsStepIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .steps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StepsStepID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.steps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StepsStepIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.steps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2StepsStepIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .steps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2StepsStepIDMutationKey() {
  return ['api', '/api/v2/steps/{stepID}', 'PUT'] as const
}

export function getPutApiV2StepsStepIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.steps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2StepsStepIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.steps(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2StepsStepID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.steps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.steps>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v2.steps>['put']>[1]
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
  const mutationDefaults = getPutApiV2StepsStepIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
