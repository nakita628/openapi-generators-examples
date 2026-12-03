import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getApisAuthenticationK8sIoV1IndexQueryKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/'] as const
}

export function getApisAuthenticationK8sIoV1IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisAuthenticationK8sIoV1IndexQueryKey>
  >({
    queryKey: getApisAuthenticationK8sIoV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis['authentication.k8s.io'].v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApisAuthenticationK8sIoV1Index<
  TData = Extract<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisAuthenticationK8sIoV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApisAuthenticationK8sIoV1IndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/selfsubjectreviews', 'POST'] as const
}

export function getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['authentication.k8s.io'].v1.selfsubjectreviews.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostApisAuthenticationK8sIoV1Selfsubjectreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApisAuthenticationK8sIoV1SelfsubjectreviewsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostApisAuthenticationK8sIoV1TokenreviewsMutationKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/tokenreviews', 'POST'] as const
}

export function getPostApisAuthenticationK8sIoV1TokenreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisAuthenticationK8sIoV1TokenreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis['authentication.k8s.io'].v1.tokenreviews.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostApisAuthenticationK8sIoV1Tokenreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
          >[0]
          options?: Parameters<
            (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApisAuthenticationK8sIoV1TokenreviewsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
