import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisAuthorizationK8sIoV1IndexKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/'] as const
}

export function useGetApisAuthorizationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['authorization.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAuthorizationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['authorization.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAuthorizationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['authorization.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAuthorizationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['authorization.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsKey() {
  return [
    'apis',
    '/apis/authorization.k8s.io/v1/namespaces/{namespace}/localsubjectaccessreviews',
    'POST',
  ] as const
}

export function usePostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviews<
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
>(
  params: Parameters<(typeof client.apis)['authorization.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.apis['authorization.k8s.io'].v1
          .namespaces(params)
          .localsubjectaccessreviews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApisAuthorizationK8sIoV1SelfsubjectaccessreviewsKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews', 'POST'] as const
}

export function usePostApisAuthorizationK8sIoV1Selfsubjectaccessreviews<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAuthorizationK8sIoV1SelfsubjectaccessreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectaccessreviews']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'authorization.k8s.io'
        ].v1.selfsubjectaccessreviews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApisAuthorizationK8sIoV1SelfsubjectrulesreviewsKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews', 'POST'] as const
}

export function usePostApisAuthorizationK8sIoV1Selfsubjectrulesreviews<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAuthorizationK8sIoV1SelfsubjectrulesreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['selfsubjectrulesreviews']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'authorization.k8s.io'
        ].v1.selfsubjectrulesreviews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApisAuthorizationK8sIoV1SubjectaccessreviewsKey() {
  return ['apis', '/apis/authorization.k8s.io/v1/subjectaccessreviews', 'POST'] as const
}

export function usePostApisAuthorizationK8sIoV1Subjectaccessreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAuthorizationK8sIoV1SubjectaccessreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authorization.k8s.io']['v1']['subjectaccessreviews']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'authorization.k8s.io'
        ].v1.subjectaccessreviews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
