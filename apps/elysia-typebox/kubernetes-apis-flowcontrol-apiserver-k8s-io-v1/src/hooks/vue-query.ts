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

export function getApisFlowcontrolApiserverK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/'] as const
}

export function getApisFlowcontrolApiserverK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisFlowcontrolApiserverK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisFlowcontrolApiserverK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisFlowcontrolApiserverK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.get({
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

export function getApisFlowcontrolApiserverK8sIoV1FlowschemasQueryKey(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', keyArgs] as const
}

export function getApisFlowcontrolApiserverK8sIoV1FlowschemasQueryOptions(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
  >[0],
) {
  return {
    queryKey: getApisFlowcontrolApiserverK8sIoV1FlowschemasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.flowschemas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1Flowschemas<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']>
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisFlowcontrolApiserverK8sIoV1FlowschemasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisFlowcontrolApiserverK8sIoV1FlowschemasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.flowschemas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApisFlowcontrolApiserverK8sIoV1FlowschemasMutationKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', 'POST'] as const
}

export function getPostApisFlowcontrolApiserverK8sIoV1FlowschemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisFlowcontrolApiserverK8sIoV1FlowschemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.flowschemas.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApisFlowcontrolApiserverK8sIoV1Flowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']>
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['post']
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
  const mutationDefaults = getPostApisFlowcontrolApiserverK8sIoV1FlowschemasMutationOptions<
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

export function getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasMutationKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', 'DELETE'] as const
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'flowcontrol.apiserver.k8s.io'
      ].v1.flowschemas.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1Flowschemas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
      >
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']['delete']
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
  const mutationDefaults = getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasMutationOptions<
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

export function getApisFlowcontrolApiserverK8sIoV1FlowschemasNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}',
    toValue(params),
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1FlowschemasNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApisFlowcontrolApiserverK8sIoV1FlowschemasNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .flowschemas(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisFlowcontrolApiserverK8sIoV1FlowschemasNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApisFlowcontrolApiserverK8sIoV1FlowschemasNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}', 'PUT'] as const
}

export function getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .flowschemas(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['put']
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
  const mutationDefaults = getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationOptions<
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

export function getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}', 'DELETE'] as const
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .flowschemas(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
  const mutationDefaults = getDeleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationOptions<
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

export function getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}', 'PATCH'] as const
}

export function getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .flowschemas(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisFlowcontrolApiserverK8sIoV1FlowschemasName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
  const mutationDefaults = getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameMutationOptions<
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

export function getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    toValue(params),
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .flowschemas(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .flowschemas(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status', 'PUT'] as const
}

export function getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .flowschemas(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
  const mutationDefaults =
    getPutApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationOptions<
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

export function getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .flowschemas(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['flowschemas']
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
  const mutationDefaults =
    getPatchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusMutationOptions<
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

export function getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsQueryKey(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    keyArgs,
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
  >[0],
) {
  return {
    queryKey: getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'flowcontrol.apiserver.k8s.io'
      ].v1.prioritylevelconfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey:
        getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.prioritylevelconfigurations.get({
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

export function getPostApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    'POST',
  ] as const
}

export function getPostApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'flowcontrol.apiserver.k8s.io'
      ].v1.prioritylevelconfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
      >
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['post']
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
    getPostApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationOptions<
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

export function getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    'DELETE',
  ] as const
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'flowcontrol.apiserver.k8s.io'
      ].v1.prioritylevelconfigurations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1Prioritylevelconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
      >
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']['delete']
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
    getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsMutationOptions<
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

export function getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    toValue(params),
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .prioritylevelconfigurations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    'PUT',
  ] as const
}

export function getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .prioritylevelconfigurations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['put']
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
    getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationOptions<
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

export function getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .prioritylevelconfigurations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
    getDeleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationOptions<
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

export function getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .prioritylevelconfigurations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
  const mutationDefaults =
    getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameMutationOptions<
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

export function getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    toValue(params),
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .prioritylevelconfigurations(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
          .prioritylevelconfigurations(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .prioritylevelconfigurations(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
  const mutationDefaults =
    getPutApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationOptions<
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

export function getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1
        .prioritylevelconfigurations(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['prioritylevelconfigurations']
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
  const mutationDefaults =
    getPatchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusMutationOptions<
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

export function getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasQueryKey() {
  return ['apis', '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas'] as const
}

export function getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasQueryOptions(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
  >[0],
) {
  return {
    queryKey: getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'flowcontrol.apiserver.k8s.io'
      ].v1.watch.flowschemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1WatchFlowschemas<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.watch.flowschemas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/{name}',
    toValue(params),
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
        .flowschemas(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1WatchFlowschemasName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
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
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['flowschemas']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
          .flowschemas(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsQueryKey() {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
  >[0],
) {
  return {
    queryKey: getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'flowcontrol.apiserver.k8s.io'
      ].v1.watch.prioritylevelconfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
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
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'flowcontrol.apiserver.k8s.io'
        ].v1.watch.prioritylevelconfigurations.get({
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

export function getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/{name}',
    toValue(params),
  ] as const
}

export function getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
        .prioritylevelconfigurations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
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
                  (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['flowcontrol.apiserver.k8s.io']['v1']['watch']['prioritylevelconfigurations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['flowcontrol.apiserver.k8s.io'].v1.watch
          .prioritylevelconfigurations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
