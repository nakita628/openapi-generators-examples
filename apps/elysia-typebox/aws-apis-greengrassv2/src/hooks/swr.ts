import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGreengrassKey() {
  return ['greengrass'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGetGreengrassServiceroleKey() {
  return ['greengrass', '/greengrass/servicerole'] as const
}

export function useGetGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.servicerole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassServiceroleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.servicerole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.servicerole.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassServiceroleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.servicerole.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassServiceroleKey() {
  return ['greengrass', '/greengrass/servicerole', 'PUT'] as const
}

export function usePutGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.servicerole.put>[0]
      options?: Parameters<typeof client.greengrass.servicerole.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassServiceroleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.servicerole.put>[0]
        options?: Parameters<typeof client.greengrass.servicerole.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.servicerole.put>[0]
            options?: Parameters<typeof client.greengrass.servicerole.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.servicerole.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGreengrassServiceroleKey() {
  return ['greengrass', '/greengrass/servicerole', 'DELETE'] as const
}

export function useDeleteGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
      options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassServiceroleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
        options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
            options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.servicerole.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesKey() {
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/associateClientDevices',
    'POST',
  ] as const
}

export function usePostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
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
              ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .associateClientDevices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesKey() {
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/disassociateClientDevices',
    'POST',
  ] as const
}

export function usePostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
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
                typeof client.greengrass.v2.coreDevices
              >['disassociateClientDevices']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.greengrass.v2.coreDevices
              >['disassociateClientDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .disassociateClientDevices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGreengrassV2DeploymentsDeploymentIdCancelKey() {
  return ['greengrass', '/greengrass/v2/deployments/{deploymentId}/cancel', 'POST'] as const
}

export function usePostGreengrassV2DeploymentsDeploymentIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassV2DeploymentsDeploymentIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']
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
            body?: Parameters<
              ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2
          .deployments(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGreengrassV2CreateComponentVersionKey() {
  return ['greengrass', '/greengrass/v2/createComponentVersion', 'POST'] as const
}

export function usePostGreengrassV2CreateComponentVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.createComponentVersion.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.createComponentVersion.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[0]
      options?: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassV2CreateComponentVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.createComponentVersion.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[0]
        options?: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[0]
            options?: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2.createComponentVersion.post(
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

export function getGetGreengrassV2DeploymentsKey(
  options?: Parameters<typeof client.greengrass.v2.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/deployments', keyArgs] as const
}

export function useGetGreengrassV2Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.v2.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2DeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.v2.deployments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2DeploymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGreengrassV2DeploymentsKey() {
  return ['greengrass', '/greengrass/v2/deployments', 'POST'] as const
}

export function usePostGreengrassV2Deployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.deployments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.deployments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.v2.deployments.post>[0]
      options?: Parameters<typeof client.greengrass.v2.deployments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassV2DeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.deployments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.v2.deployments.post>[0]
        options?: Parameters<typeof client.greengrass.v2.deployments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.v2.deployments.post>[0]
            options?: Parameters<typeof client.greengrass.v2.deployments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2.deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassV2ComponentsArnKey(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/components/{arn}', params, keyArgs] as const
}

export function useGetGreengrassV2ComponentsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.components(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2ComponentsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.components(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGreengrassV2ComponentsArnKey() {
  return ['greengrass', '/greengrass/v2/components/{arn}', 'DELETE'] as const
}

export function useDeleteGreengrassV2ComponentsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassV2ComponentsArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2
          .components(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassV2CoreDevicesCoreDeviceThingNameKey(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
) {
  return ['greengrass', '/greengrass/v2/coreDevices/{coreDeviceThingName}', params] as const
}

export function useGetGreengrassV2CoreDevicesCoreDeviceThingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.coreDevices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2CoreDevicesCoreDeviceThingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.coreDevices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGreengrassV2CoreDevicesCoreDeviceThingNameKey() {
  return ['greengrass', '/greengrass/v2/coreDevices/{coreDeviceThingName}', 'DELETE'] as const
}

export function useDeleteGreengrassV2CoreDevicesCoreDeviceThingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassV2CoreDevicesCoreDeviceThingNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassV2DeploymentsDeploymentIdKey(
  params: Parameters<typeof client.greengrass.v2.deployments>[0],
) {
  return ['greengrass', '/greengrass/v2/deployments/{deploymentId}', params] as const
}

export function useGetGreengrassV2DeploymentsDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2DeploymentsDeploymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2DeploymentsDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2DeploymentsDeploymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGreengrassV2DeploymentsDeploymentIdKey() {
  return ['greengrass', '/greengrass/v2/deployments/{deploymentId}', 'DELETE'] as const
}

export function useDeleteGreengrassV2DeploymentsDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGreengrassV2DeploymentsDeploymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2
          .deployments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassV2ComponentsArnMetadataKey(
  params: Parameters<typeof client.greengrass.v2.components>[0],
) {
  return ['greengrass', '/greengrass/v2/components/{arn}/metadata', params] as const
}

export function useGetGreengrassV2ComponentsArnMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnMetadataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .components(params)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2ComponentsArnMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnMetadataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .components(params)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassV2ComponentsArnArtifactsArtifactNameKey(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.v2.components>['artifacts']>[0],
) {
  return [
    'greengrass',
    '/greengrass/v2/components/{arn}/artifacts/{artifactName}',
    params,
    params2,
  ] as const
}

export function useGetGreengrassV2ComponentsArnArtifactsArtifactName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.v2.components>['artifacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnArtifactsArtifactNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .components(params)
          .artifacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2ComponentsArnArtifactsArtifactName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  params2: Parameters<ReturnType<typeof client.greengrass.v2.components>['artifacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnArtifactsArtifactNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .components(params)
          .artifacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassThingsThingNameConnectivityInfoKey(
  params: Parameters<typeof client.greengrass.things>[0],
) {
  return ['greengrass', '/greengrass/things/{thingName}/connectivityInfo', params] as const
}

export function useGetGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassThingsThingNameConnectivityInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .things(params)
          .connectivityInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassThingsThingNameConnectivityInfoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass
          .things(params)
          .connectivityInfo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGreengrassThingsThingNameConnectivityInfoKey() {
  return ['greengrass', '/greengrass/things/{thingName}/connectivityInfo', 'PUT'] as const
}

export function usePutGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGreengrassThingsThingNameConnectivityInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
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
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass
          .things(params)
          .connectivityInfo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesKey(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/associatedClientDevices',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesKey(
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
            ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .associatedClientDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesKey(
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
            ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .associatedClientDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassV2ComponentsArnVersionsKey(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/components/{arn}/versions', params, keyArgs] as const
}

export function useGetGreengrassV2ComponentsArnVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .components(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2ComponentsArnVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.components>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsArnVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .components(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassV2ComponentsKey(
  options?: Parameters<typeof client.greengrass.v2.components.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/components', keyArgs] as const
}

export function useGetGreengrassV2Components<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.components.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.components.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.v2.components.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.components.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.components.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2Components<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.components.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.components.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.v2.components.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2ComponentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.components.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.components.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassV2CoreDevicesKey(
  options?: Parameters<typeof client.greengrass.v2.coreDevices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/coreDevices', keyArgs] as const
}

export function useGetGreengrassV2CoreDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.v2.coreDevices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.coreDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2CoreDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.greengrass.v2.coreDevices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2.coreDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsKey(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/effectiveDeployments',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsKey(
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
            ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .effectiveDeployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsKey(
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
            ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .effectiveDeployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsKey(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/installedComponents',
    params,
    keyArgs,
  ] as const
}

export function useGetGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsKey(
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
            ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .installedComponents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.greengrass.v2.coreDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsKey(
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
            ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(params)
          .installedComponents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGreengrassV2ResolveComponentCandidatesKey() {
  return ['greengrass', '/greengrass/v2/resolveComponentCandidates', 'POST'] as const
}

export function usePostGreengrassV2ResolveComponentCandidates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.resolveComponentCandidates.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.resolveComponentCandidates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[0]
      options?: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGreengrassV2ResolveComponentCandidatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.greengrass.v2.resolveComponentCandidates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[0]
        options?: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[0]
            options?: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.greengrass.v2.resolveComponentCandidates.post(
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
