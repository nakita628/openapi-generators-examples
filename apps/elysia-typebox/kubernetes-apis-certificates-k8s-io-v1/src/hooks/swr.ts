import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisCertificatesK8sIoV1IndexKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/'] as const
}

export function useGetApisCertificatesK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1CertificatesigningrequestsKey(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests', keyArgs] as const
}

export function useGetApisCertificatesK8sIoV1Certificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.certificatesigningrequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1Certificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.certificatesigningrequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisCertificatesK8sIoV1CertificatesigningrequestsKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests', 'POST'] as const
}

export function usePostApisCertificatesK8sIoV1Certificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisCertificatesK8sIoV1CertificatesigningrequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'certificates.k8s.io'
        ].v1.certificatesigningrequests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests', 'DELETE'] as const
}

export function useDeleteApisCertificatesK8sIoV1Certificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'certificates.k8s.io'
        ].v1.certificatesigningrequests.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}', params] as const
}

export function useGetApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}', 'PUT'] as const
}

export function usePutApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['put']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsNameKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisCertificatesK8sIoV1CertificatesigningrequestsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['delete']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisCertificatesK8sIoV1CertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['patch']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    params,
  ] as const
}

export function useGetApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['approval']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .approval.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['approval']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .approval.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    'PUT',
  ] as const
}

export function usePutApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['put']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .approval.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/approval',
    'PATCH',
  ] as const
}

export function usePatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApproval<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['approval']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['approval']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['approval']['patch']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['approval']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .approval.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    params,
  ] as const
}

export function useGetApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['put']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
          >['status']['patch']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['certificatesigningrequests']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .certificatesigningrequests(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1ClustertrustbundlesKey(
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles', keyArgs] as const
}

export function useGetApisCertificatesK8sIoV1Clustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1ClustertrustbundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.clustertrustbundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1Clustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1ClustertrustbundlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.clustertrustbundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisCertificatesK8sIoV1ClustertrustbundlesKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles', 'POST'] as const
}

export function usePostApisCertificatesK8sIoV1Clustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisCertificatesK8sIoV1ClustertrustbundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'certificates.k8s.io'
        ].v1.clustertrustbundles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCertificatesK8sIoV1ClustertrustbundlesKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles', 'DELETE'] as const
}

export function useDeleteApisCertificatesK8sIoV1Clustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisCertificatesK8sIoV1ClustertrustbundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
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
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'certificates.k8s.io'
        ].v1.clustertrustbundles.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1ClustertrustbundlesNameKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
) {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', params] as const
}

export function useGetApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1ClustertrustbundlesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .clustertrustbundles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1ClustertrustbundlesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .clustertrustbundles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisCertificatesK8sIoV1ClustertrustbundlesNameKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', 'PUT'] as const
}

export function usePutApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApisCertificatesK8sIoV1ClustertrustbundlesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['put']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .clustertrustbundles(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCertificatesK8sIoV1ClustertrustbundlesNameKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', 'DELETE'] as const
}

export function useDeleteApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApisCertificatesK8sIoV1ClustertrustbundlesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['delete']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .clustertrustbundles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisCertificatesK8sIoV1ClustertrustbundlesNameKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/clustertrustbundles/{name}', 'PATCH'] as const
}

export function usePatchApisCertificatesK8sIoV1ClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApisCertificatesK8sIoV1ClustertrustbundlesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
          >['patch']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['clustertrustbundles']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .clustertrustbundles(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    params,
    keyArgs,
  ] as const
}

export function useGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    'POST',
  ] as const
}

export function usePostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['post']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests',
    'DELETE',
  ] as const
}

export function useDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']['delete']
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
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    'PUT',
  ] as const
}

export function usePutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['put']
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
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    'DELETE',
  ] as const
}

export function useDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['delete']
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
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}',
    'PATCH',
  ] as const
}

export function usePatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['patch']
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
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    params,
    params2,
  ] as const
}

export function useGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
        >['podcertificaterequests']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    'PUT',
  ] as const
}

export function usePutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['put']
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
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusKey() {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/namespaces/{namespace}/podcertificaterequests/{name}/status',
    'PATCH',
  ] as const
}

export function usePatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
          >['podcertificaterequests']
        >['status']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
              >['podcertificaterequests']
            >['status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
            >['podcertificaterequests']
          >['status']['patch']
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
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.apis)['certificates.k8s.io']['v1']['namespaces']
                >['podcertificaterequests']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1
          .namespaces(params)
          .podcertificaterequests(params2)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1PodcertificaterequestsKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/podcertificaterequests'] as const
}

export function useGetApisCertificatesK8sIoV1Podcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1PodcertificaterequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.podcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1Podcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1PodcertificaterequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.podcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests'] as const
}

export function useGetApisCertificatesK8sIoV1WatchCertificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.watch.certificatesigningrequests.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1WatchCertificatesigningrequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.watch.certificatesigningrequests.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests/{name}',
    params,
  ] as const
}

export function useGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .certificatesigningrequests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['certificatesigningrequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .certificatesigningrequests(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1WatchClustertrustbundlesKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/clustertrustbundles'] as const
}

export function useGetApisCertificatesK8sIoV1WatchClustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchClustertrustbundlesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.watch.clustertrustbundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1WatchClustertrustbundles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchClustertrustbundlesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.watch.clustertrustbundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1WatchClustertrustbundlesNameKey(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
  >[0],
) {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/clustertrustbundles/{name}', params] as const
}

export function useGetApisCertificatesK8sIoV1WatchClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchClustertrustbundlesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .clustertrustbundles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1WatchClustertrustbundlesName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchClustertrustbundlesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['clustertrustbundles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .clustertrustbundles(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/watch/namespaces/{namespace}/podcertificaterequests',
    params,
  ] as const
}

export function useGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .namespaces(params)
          .podcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
      >['podcertificaterequests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
            >['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .namespaces(params)
          .podcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameKey(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']
  >[0],
) {
  return [
    'apis',
    '/apis/certificates.k8s.io/v1/watch/namespaces/{namespace}/podcertificaterequests/{name}',
    params,
    params2,
  ] as const
}

export function useGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .namespaces(params)
          .podcertificaterequests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
          >['podcertificaterequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']>[0],
  params2: Parameters<
    ReturnType<
      (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
    >['podcertificaterequests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
        >['podcertificaterequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.apis)['certificates.k8s.io']['v1']['watch']['namespaces']
              >['podcertificaterequests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['certificates.k8s.io'].v1.watch
          .namespaces(params)
          .podcertificaterequests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisCertificatesK8sIoV1WatchPodcertificaterequestsKey() {
  return ['apis', '/apis/certificates.k8s.io/v1/watch/podcertificaterequests'] as const
}

export function useGetApisCertificatesK8sIoV1WatchPodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchPodcertificaterequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.watch.podcertificaterequests.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisCertificatesK8sIoV1WatchPodcertificaterequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisCertificatesK8sIoV1WatchPodcertificaterequestsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['certificates.k8s.io']['v1']['watch']['podcertificaterequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['certificates.k8s.io'].v1.watch.podcertificaterequests.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
