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

export function getApisAdmissionregistrationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/admissionregistration.k8s.io/v1/'] as const
}

export function getApisAdmissionregistrationK8sIoV1IndexQueryOptions(
  options?: Parameters<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAdmissionregistrationK8sIoV1IndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1IndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.get({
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

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingadmissionpolicies.get({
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

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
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
    getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicies.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
        getApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
    getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicies(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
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
    getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicybindings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey:
        getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingadmissionpolicybindings.get({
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

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicybindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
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
    getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingadmissionpolicybindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
        getApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicybindings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
    getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingadmissionpolicybindings(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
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
    getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingwebhookconfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey:
        getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingwebhookconfigurations.get({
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

export function getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingwebhookconfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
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
    getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.mutatingwebhookconfigurations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
        getApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingwebhookconfigurations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
    getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
    getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .mutatingwebhookconfigurations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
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
    getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey:
        getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingadmissionpolicies.get({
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

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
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
    getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicies.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
        getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
                >['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
        getApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(toValue(params))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
                >['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicies(toValue(params))
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
                >['status']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicybindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey:
        getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingadmissionpolicybindings.get({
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

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicybindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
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
    getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingadmissionpolicybindings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
        getApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicybindings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingadmissionpolicybindings(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    keyArgs,
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingwebhookconfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey:
        getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingwebhookconfigurations.get({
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

export function getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    'POST',
  ] as const
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingwebhookconfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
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
    getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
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
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.validatingwebhookconfigurations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
        getApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingwebhookconfigurations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'PUT',
  ] as const
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
    getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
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

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'DELETE',
  ] as const
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
    getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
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

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'PATCH',
  ] as const
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
        .validatingwebhookconfigurations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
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
    getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameMutationOptions<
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

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey() {
  return ['apis', '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies'] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.mutatingadmissionpolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.watch.mutatingadmissionpolicies.get({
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

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .mutatingadmissionpolicies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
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
        getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingadmissionpolicies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.mutatingadmissionpolicybindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.watch.mutatingadmissionpolicybindings.get({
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

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .mutatingadmissionpolicybindings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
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
        getApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingadmissionpolicybindings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.mutatingwebhookconfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.watch.mutatingwebhookconfigurations.get({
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

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .mutatingwebhookconfigurations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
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
        getApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingwebhookconfigurations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.validatingadmissionpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicies<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.watch.validatingadmissionpolicies.get({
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

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .validatingadmissionpolicies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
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
        getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingadmissionpolicies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.validatingadmissionpolicybindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindings<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.watch.validatingadmissionpolicybindings.get({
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

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .validatingadmissionpolicybindings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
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
        getApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameQueryKey(
          params,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingadmissionpolicybindings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations',
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryOptions(
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
  >[0],
) {
  return {
    queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis[
        'admissionregistration.k8s.io'
      ].v1.watch.validatingwebhookconfigurations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurations<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.watch.validatingwebhookconfigurations.get({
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

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
    >[0]
  >,
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations/{name}',
    toValue(params),
  ] as const
}

export function getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
        .validatingwebhookconfigurations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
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
                  (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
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
        getApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingwebhookconfigurations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
