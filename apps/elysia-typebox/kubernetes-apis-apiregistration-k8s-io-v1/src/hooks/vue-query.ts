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

export function getApisKey() {
  return ['apis'] as const
}

export function getApisApiregistrationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/'] as const
}

export function getApisApiregistrationK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisApiregistrationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiregistrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiregistrationK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisApiregistrationK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.get({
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

export function getApisApiregistrationK8sIoV1ApiservicesQueryKey(
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', keyArgs] as const
}

export function getApisApiregistrationK8sIoV1ApiservicesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
  >[0],
) {
  return {
    queryKey: getApisApiregistrationK8sIoV1ApiservicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiregistrationK8sIoV1Apiservices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisApiregistrationK8sIoV1ApiservicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.get({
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

export function getPostApisApiregistrationK8sIoV1ApiservicesMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', 'POST'] as const
}

export function getPostApisApiregistrationK8sIoV1ApiservicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisApiregistrationK8sIoV1ApiservicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']>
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
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['post']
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
  const mutationDefaults = getPostApisApiregistrationK8sIoV1ApiservicesMutationOptions<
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

export function getDeleteApisApiregistrationK8sIoV1ApiservicesMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices', 'DELETE'] as const
}

export function getDeleteApisApiregistrationK8sIoV1ApiservicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiregistrationK8sIoV1ApiservicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.apiservices.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiregistrationK8sIoV1Apiservices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']>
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
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']['delete']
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
  const mutationDefaults = getDeleteApisApiregistrationK8sIoV1ApiservicesMutationOptions<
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

export function getApisApiregistrationK8sIoV1ApiservicesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
) {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', toValue(params)] as const
}

export function getApisApiregistrationK8sIoV1ApiservicesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisApiregistrationK8sIoV1ApiservicesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiregistrationK8sIoV1ApiservicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['get']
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
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiregistrationK8sIoV1ApiservicesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'PUT'] as const
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiregistrationK8sIoV1ApiservicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['put']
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
  const mutationDefaults = getPutApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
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

export function getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'DELETE'] as const
}

export function getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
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
  const mutationDefaults = getDeleteApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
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

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}', 'PATCH'] as const
}

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisApiregistrationK8sIoV1ApiservicesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['patch']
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
  const mutationDefaults = getPatchApisApiregistrationK8sIoV1ApiservicesNameMutationOptions<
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

export function getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status',
    toValue(params),
  ] as const
}

export function getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['status']['get']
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
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiregistrationK8sIoV1ApiservicesNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1
          .apiservices(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', 'PUT'] as const
}

export function getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['put']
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
  const mutationDefaults = getPutApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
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

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/apiservices/{name}/status', 'PATCH'] as const
}

export function getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1
        .apiservices(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisApiregistrationK8sIoV1ApiservicesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['apiservices']
              >['status']['patch']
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
  const mutationDefaults = getPatchApisApiregistrationK8sIoV1ApiservicesNameStatusMutationOptions<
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

export function getApisApiregistrationK8sIoV1WatchApiservicesQueryKey() {
  return ['apis', '/apis/apiregistration.k8s.io/v1/watch/apiservices'] as const
}

export function getApisApiregistrationK8sIoV1WatchApiservicesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
  >[0],
) {
  return {
    queryKey: getApisApiregistrationK8sIoV1WatchApiservicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.watch.apiservices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiregistrationK8sIoV1WatchApiservices<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisApiregistrationK8sIoV1WatchApiservicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'apiregistration.k8s.io'
        ].v1.watch.apiservices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']>[0]
  >,
) {
  return [
    'apis',
    '/apis/apiregistration.k8s.io/v1/watch/apiservices/{name}',
    toValue(params),
  ] as const
}

export function getApisApiregistrationK8sIoV1WatchApiservicesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['apiregistration.k8s.io'].v1.watch
        .apiservices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisApiregistrationK8sIoV1WatchApiservicesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
                >['get']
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
                  (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['apiregistration.k8s.io']['v1']['watch']['apiservices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisApiregistrationK8sIoV1WatchApiservicesNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['apiregistration.k8s.io'].v1.watch
          .apiservices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
