import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApisKey() {
  return ['apis'] as const
}

export function getGetApisAdmissionregistrationK8sIoV1IndexKey() {
  return ['apis', '/apis/admissionregistration.k8s.io/v1/'] as const
}

export function useGetApisAdmissionregistrationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1Index<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1IndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.apis)['admissionregistration.k8s.io']['v1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesKey(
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

export function useGetApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.mutatingadmissionpolicies.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.mutatingadmissionpolicies.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingadmissionpolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingadmissionpolicies.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicies(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/{name}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicies']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicies(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsKey(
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

export function useGetApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.mutatingadmissionpolicybindings.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1Mutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.mutatingadmissionpolicybindings.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingadmissionpolicybindings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingadmissionpolicybindings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicybindings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicybindings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/{name}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAdmissionregistrationK8sIoV1MutatingadmissionpolicybindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingadmissionpolicybindings']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingadmissionpolicybindings(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsKey(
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

export function useGetApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.mutatingwebhookconfigurations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1Mutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.mutatingwebhookconfigurations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingwebhookconfigurations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.mutatingwebhookconfigurations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingwebhookconfigurations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingwebhookconfigurations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/{name}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAdmissionregistrationK8sIoV1MutatingwebhookconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['mutatingwebhookconfigurations']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .mutatingwebhookconfigurations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesKey(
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

export function useGetApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.validatingadmissionpolicies.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1Validatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.validatingadmissionpolicies.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingadmissionpolicies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingadmissionpolicies.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatus<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/{name}/status',
    'PATCH',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpoliciesNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicies']
              >['status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicies(params)
          .status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsKey(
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

export function useGetApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.validatingadmissionpolicybindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1Validatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.validatingadmissionpolicybindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingadmissionpolicybindings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingadmissionpolicybindings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicybindings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicybindings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/{name}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAdmissionregistrationK8sIoV1ValidatingadmissionpolicybindingsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingadmissionpolicybindings']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingadmissionpolicybindings(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsKey(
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

export function useGetApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.validatingwebhookconfigurations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1Validatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.validatingwebhookconfigurations.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingwebhookconfigurations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    'DELETE',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
      >[0]
      options?: Parameters<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
        >[0]
        options?: Parameters<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
            >[0]
            options?: Parameters<
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis[
          'admissionregistration.k8s.io'
        ].v1.validatingwebhookconfigurations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'PUT',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingwebhookconfigurations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingwebhookconfigurations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/{name}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApisAdmissionregistrationK8sIoV1ValidatingwebhookconfigurationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.apis)['admissionregistration.k8s.io']['v1']['validatingwebhookconfigurations']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1
          .validatingwebhookconfigurations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesKey() {
  return ['apis', '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies'] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.watch.mutatingadmissionpolicies.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis['admissionregistration.k8s.io'].v1.watch.mutatingadmissionpolicies.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings',
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.mutatingadmissionpolicybindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.mutatingadmissionpolicybindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingadmissionpolicybindingsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations',
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.mutatingwebhookconfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.mutatingwebhookconfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['mutatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchMutatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .mutatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies',
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.validatingadmissionpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.validatingadmissionpolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpoliciesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingadmissionpolicies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings',
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.validatingadmissionpolicybindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.validatingadmissionpolicybindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameKey(
            params,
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingadmissionpolicybindingsNameKey(
            params,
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
              (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingadmissionpolicybindings']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingadmissionpolicybindings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsKey() {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations',
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.validatingwebhookconfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.apis[
            'admissionregistration.k8s.io'
          ].v1.watch.validatingwebhookconfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameKey(
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
  >[0],
) {
  return [
    'apis',
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations/{name}',
    params,
  ] as const
}

export function useGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsName<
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
  params: Parameters<
    (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.apis)['admissionregistration.k8s.io']['v1']['watch']['validatingwebhookconfigurations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApisAdmissionregistrationK8sIoV1WatchValidatingwebhookconfigurationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.apis['admissionregistration.k8s.io'].v1.watch
          .validatingwebhookconfigurations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
