import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisAuthorizationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/'] as const
}

export function getApisAuthorizationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['authorization.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAuthorizationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisAuthorizationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['authorization.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApisAuthorizationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApisAuthorizationK8sIoV1IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['authorization.k8s.io']['v1']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAuthorizationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsMutationKey() {
  return [
    'apis',
    '/apis/authorization.k8s.io/v1/namespaces/{namespace}/localsubjectaccessreviews',
    'POST',
  ] as const
}

export function getPostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
        >['localsubjectaccessreviews']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.apis)['authorization.k8s.io']['v1']['namespaces']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
          >['localsubjectaccessreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
        >['localsubjectaccessreviews']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
        >['localsubjectaccessreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['authorization.k8s.io'].v1
        .namespaces(params)
        .localsubjectaccessreviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
        >['localsubjectaccessreviews']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.apis)['authorization.k8s.io']['v1']['namespaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
                >['localsubjectaccessreviews']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
              >['localsubjectaccessreviews']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['authorization.k8s.io']['v1']['namespaces']
              >['localsubjectaccessreviews']['post']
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
    const mutationDefaults =
      getPostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsMutationOptions<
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

export function getPostApisAuthorizationK8sIoV1SelfsubjectaccessreviewsMutationKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews', 'POST'] as const
}

export function getPostApisAuthorizationK8sIoV1SelfsubjectaccessreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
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
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAuthorizationK8sIoV1SelfsubjectaccessreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'authorization.k8s.io'
      ].v1.selfsubjectaccessreviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAuthorizationK8sIoV1Selfsubjectaccessreviews<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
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
    const mutationDefaults = getPostApisAuthorizationK8sIoV1SelfsubjectaccessreviewsMutationOptions<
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

export function getPostApisAuthorizationK8sIoV1SelfsubjectrulesreviewsMutationKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews', 'POST'] as const
}

export function getPostApisAuthorizationK8sIoV1SelfsubjectrulesreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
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
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAuthorizationK8sIoV1SelfsubjectrulesreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'authorization.k8s.io'
      ].v1.selfsubjectrulesreviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAuthorizationK8sIoV1Selfsubjectrulesreviews<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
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
    const mutationDefaults = getPostApisAuthorizationK8sIoV1SelfsubjectrulesreviewsMutationOptions<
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

export function getPostApisAuthorizationK8sIoV1SubjectaccessreviewsMutationKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/subjectaccessreviews', 'POST'] as const
}

export function getPostApisAuthorizationK8sIoV1SubjectaccessreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAuthorizationK8sIoV1SubjectaccessreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis[
        'authorization.k8s.io'
      ].v1.subjectaccessreviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApisAuthorizationK8sIoV1Subjectaccessreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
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
    const mutationDefaults = getPostApisAuthorizationK8sIoV1SubjectaccessreviewsMutationOptions<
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
