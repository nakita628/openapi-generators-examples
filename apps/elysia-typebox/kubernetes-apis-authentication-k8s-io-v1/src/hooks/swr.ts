import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisAuthenticationK8sIoV1IndexKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/'] as const
}

export function useGetApisAuthenticationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAuthenticationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['authentication.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAuthenticationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['authentication.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAuthenticationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['authentication.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAuthenticationK8sIoV1SelfsubjectreviewsKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/selfsubjectreviews', 'POST'] as const
}

export function usePostApisAuthenticationK8sIoV1Selfsubjectreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAuthenticationK8sIoV1SelfsubjectreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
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
              (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authentication.k8s.io']['v1']['selfsubjectreviews']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'authentication.k8s.io'
        ].v1.selfsubjectreviews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApisAuthenticationK8sIoV1TokenreviewsKey() {
  return ['apis', '/apis/authentication.k8s.io/v1/tokenreviews', 'POST'] as const
}

export function usePostApisAuthenticationK8sIoV1Tokenreviews<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAuthenticationK8sIoV1TokenreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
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
              (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['authentication.k8s.io']['v1']['tokenreviews']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['authentication.k8s.io'].v1.tokenreviews.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
