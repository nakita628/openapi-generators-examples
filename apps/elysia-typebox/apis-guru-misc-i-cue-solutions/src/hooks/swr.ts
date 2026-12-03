import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdministrationKey() {
  return ['administration'] as const
}

export function getForecastKey() {
  return ['forecast'] as const
}

export function getHyperparameterKey() {
  return ['hyperparameter'] as const
}

export function getInventoryKey() {
  return ['inventory'] as const
}

export function getLifecycleKey() {
  return ['lifecycle'] as const
}

export function getOutlierKey() {
  return ['outlier'] as const
}

export function getPortfolioKey() {
  return ['portfolio'] as const
}

export function getPricingKey() {
  return ['pricing'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getGetAdministrationEntityKey() {
  return ['administration', '/administration/entity'] as const
}

export function useGetAdministrationEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.entity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.administration.entity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationEntityKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.administration.entity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.entity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdministrationEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.entity.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.administration.entity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationEntityKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.administration.entity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.entity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdministrationEntityKey() {
  return ['administration', '/administration/entity', 'PUT'] as const
}

export function usePutAdministrationEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.entity.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.administration.entity.put>[0]
      options?: Parameters<typeof client.administration.entity.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdministrationEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.administration.entity.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.administration.entity.put>[0]
        options?: Parameters<typeof client.administration.entity.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.administration.entity.put>[0]
            options?: Parameters<typeof client.administration.entity.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration.entity.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdministrationEntityKey() {
  return ['administration', '/administration/entity', 'POST'] as const
}

export function usePostAdministrationEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.entity.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.entity.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.administration.entity.post>[0]
      options?: Parameters<typeof client.administration.entity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdministrationEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.administration.entity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.administration.entity.post>[0]
        options?: Parameters<typeof client.administration.entity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.administration.entity.post>[0]
            options?: Parameters<typeof client.administration.entity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration.entity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdministrationEntityIdKey() {
  return ['administration', '/administration/entity/{id}', 'DELETE'] as const
}

export function useDeleteAdministrationEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.entity>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.entity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.entity>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdministrationEntityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.entity>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.administration.entity>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration
          .entity(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdministrationFileToJsonKey() {
  return ['administration', '/administration/file-to-json', 'POST'] as const
}

export function usePostAdministrationFileToJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.administration)['file-to-json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.administration)['file-to-json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.administration)['file-to-json']['post']>[0]
      options?: Parameters<(typeof client.administration)['file-to-json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdministrationFileToJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.administration)['file-to-json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.administration)['file-to-json']['post']>[0]
        options?: Parameters<(typeof client.administration)['file-to-json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.administration)['file-to-json']['post']>[0]
            options?: Parameters<(typeof client.administration)['file-to-json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration['file-to-json'].post(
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

export function getGetAdministrationModelKey() {
  return ['administration', '/administration/model'] as const
}

export function useGetAdministrationModel<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.model.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.administration.model.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationModelKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.administration.model.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.model.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdministrationModel<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.model.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.administration.model.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationModelKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.administration.model.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.model.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdministrationModelKey() {
  return ['administration', '/administration/model', 'POST'] as const
}

export function usePostAdministrationModel<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.model.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.model.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.administration.model.post>[0]
      options?: Parameters<typeof client.administration.model.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdministrationModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.administration.model.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.administration.model.post>[0]
        options?: Parameters<typeof client.administration.model.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.administration.model.post>[0]
            options?: Parameters<typeof client.administration.model.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration.model.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdministrationModelEntityIdKey(
  params: Parameters<typeof client.administration.model>[0],
) {
  return ['administration', '/administration/model/{entityId}', params] as const
}

export function useGetAdministrationModelEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.administration.model>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationModelEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.model(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdministrationModelEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.model>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.administration.model>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationModelEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.model>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.model(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdministrationModelEntityIdKey() {
  return ['administration', '/administration/model/{entityId}', 'POST'] as const
}

export function usePostAdministrationModelEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.model>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.model>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.model>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.administration.model>['post']>[0]
        options?: Parameters<ReturnType<typeof client.administration.model>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdministrationModelEntityIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.model>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.administration.model>['post']>[0]
        options?: Parameters<ReturnType<typeof client.administration.model>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.administration.model>['post']>[0]
            options?: Parameters<ReturnType<typeof client.administration.model>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration
          .model(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdministrationPlanningLevelLockKey() {
  return ['administration', '/administration/planning-level/lock', 'POST'] as const
}

export function usePostAdministrationPlanningLevelLock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.administration)['planning-level']['lock']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.administration)['planning-level']['lock']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[0]
      options?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdministrationPlanningLevelLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.administration)['planning-level']['lock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[0]
        options?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.administration)['planning-level']['lock']['post']>[0]
            options?: Parameters<
              (typeof client.administration)['planning-level']['lock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.administration['planning-level'].lock.post(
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

export function getDeleteAdministrationPlanningLevelEntityIdIdKey() {
  return ['administration', '/administration/planning-level/{entityId}/{id}', 'DELETE'] as const
}

export function useDeleteAdministrationPlanningLevelEntityIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.administration)['planning-level']>[0],
  params2: Parameters<ReturnType<(typeof client.administration)['planning-level']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdministrationPlanningLevelEntityIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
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
              ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.administration)['planning-level']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.administration['planning-level'](params)(
          params2,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdministrationTokenKey() {
  return ['administration', '/administration/token', 'POST'] as const
}

export function usePostAdministrationToken<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.administration.token.post>[0]
      options?: Parameters<typeof client.administration.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdministrationTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.administration.token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.administration.token.post>[0]
        options?: Parameters<typeof client.administration.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.administration.token.post>[0]
            options?: Parameters<typeof client.administration.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdministrationUserKey() {
  return ['administration', '/administration/user', 'PUT'] as const
}

export function usePutAdministrationUser<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.user.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.administration.user.put>[0]
      options?: Parameters<typeof client.administration.user.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdministrationUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.administration.user.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.administration.user.put>[0]
        options?: Parameters<typeof client.administration.user.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.administration.user.put>[0]
            options?: Parameters<typeof client.administration.user.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration.user.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdministrationUserKey() {
  return ['administration', '/administration/user', 'POST'] as const
}

export function usePostAdministrationUser<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.administration.user.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.administration.user.post>[0]
      options?: Parameters<typeof client.administration.user.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdministrationUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.administration.user.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.administration.user.post>[0]
        options?: Parameters<typeof client.administration.user.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.administration.user.post>[0]
            options?: Parameters<typeof client.administration.user.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration.user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdministrationUserLockKey() {
  return ['administration', '/administration/user/lock', 'PUT'] as const
}

export function usePutAdministrationUserLock<
  TError = Exclude<Awaited<ReturnType<typeof client.administration.user.lock.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.administration.user.lock.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.administration.user.lock.put>[0]
      options?: Parameters<typeof client.administration.user.lock.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdministrationUserLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.administration.user.lock.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.administration.user.lock.put>[0]
        options?: Parameters<typeof client.administration.user.lock.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.administration.user.lock.put>[0]
            options?: Parameters<typeof client.administration.user.lock.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.administration.user.lock.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdministrationUserEntityIdKey(
  params: Parameters<typeof client.administration.user>[0],
) {
  return ['administration', '/administration/user/{entityId}', params] as const
}

export function useGetAdministrationUserEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.administration.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationUserEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdministrationUserEntityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.administration.user>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdministrationUserEntityIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.administration.user>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.administration.user(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdministrationUserEntityIdIdKey() {
  return ['administration', '/administration/user/{entityId}/{id}', 'DELETE'] as const
}

export function useDeleteAdministrationUserEntityIdId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.administration.user>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.administration.user>[0],
  params2: Parameters<ReturnType<typeof client.administration.user>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.administration.user>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.administration.user>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.administration.user>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdministrationUserEntityIdIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.administration.user>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.administration.user>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.administration.user>>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.administration.user>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.administration.user>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.administration
          .user(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostForecastKey() {
  return ['forecast', '/forecast', 'POST'] as const
}

export function usePostForecast<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.forecast.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.forecast.post>[0]
      options?: Parameters<typeof client.forecast.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.forecast.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.forecast.post>[0]
        options?: Parameters<typeof client.forecast.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.forecast.post>[0]
            options?: Parameters<typeof client.forecast.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostForecastAIKey() {
  return ['forecast', '/forecast/AI', 'POST'] as const
}

export function usePostForecastAI<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.AI.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.forecast.AI.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.forecast.AI.post>[0]
      options?: Parameters<typeof client.forecast.AI.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastAIKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.forecast.AI.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.forecast.AI.post>[0]
        options?: Parameters<typeof client.forecast.AI.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.forecast.AI.post>[0]
            options?: Parameters<typeof client.forecast.AI.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast.AI.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostForecastAIHistoryAndForecastKey() {
  return ['forecast', '/forecast/AI/history-and-forecast', 'POST'] as const
}

export function usePostForecastAIHistoryAndForecast<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast.AI)['history-and-forecast']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.forecast.AI)['history-and-forecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[0]
      options?: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastAIHistoryAndForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.forecast.AI)['history-and-forecast']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[0]
        options?: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[0]
            options?: Parameters<(typeof client.forecast.AI)['history-and-forecast']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast.AI['history-and-forecast'].post(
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

export function getPostForecastFileToForecastKey() {
  return ['forecast', '/forecast/file-to-forecast', 'POST'] as const
}

export function usePostForecastFileToForecast<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['file-to-forecast']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['file-to-forecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[0]
      options?: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastFileToForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.forecast)['file-to-forecast']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[0]
        options?: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[0]
            options?: Parameters<(typeof client.forecast)['file-to-forecast']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast['file-to-forecast'].post(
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

export function getPostForecastForecastBottomUpKey() {
  return ['forecast', '/forecast/forecast-bottom-up', 'POST'] as const
}

export function usePostForecastForecastBottomUp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['forecast-bottom-up']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['forecast-bottom-up']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[0]
      options?: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastForecastBottomUpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.forecast)['forecast-bottom-up']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[0]
        options?: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[0]
            options?: Parameters<(typeof client.forecast)['forecast-bottom-up']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast['forecast-bottom-up'].post(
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

export function getPostForecastForecastTopDownKey() {
  return ['forecast', '/forecast/forecast-top-down', 'POST'] as const
}

export function usePostForecastForecastTopDown<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['forecast-top-down']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['forecast-top-down']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[0]
      options?: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastForecastTopDownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.forecast)['forecast-top-down']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[0]
        options?: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[0]
            options?: Parameters<(typeof client.forecast)['forecast-top-down']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast['forecast-top-down'].post(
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

export function getPostForecastFullDetailKey() {
  return ['forecast', '/forecast/full-detail', 'POST'] as const
}

export function usePostForecastFullDetail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['full-detail']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['full-detail']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.forecast)['full-detail']['post']>[0]
      options?: Parameters<(typeof client.forecast)['full-detail']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastFullDetailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.forecast)['full-detail']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.forecast)['full-detail']['post']>[0]
        options?: Parameters<(typeof client.forecast)['full-detail']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.forecast)['full-detail']['post']>[0]
            options?: Parameters<(typeof client.forecast)['full-detail']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast['full-detail'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostForecastHistoryAndForecastKey() {
  return ['forecast', '/forecast/history-and-forecast', 'POST'] as const
}

export function usePostForecastHistoryAndForecast<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['history-and-forecast']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['history-and-forecast']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[0]
      options?: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastHistoryAndForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.forecast)['history-and-forecast']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[0]
        options?: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[0]
            options?: Parameters<(typeof client.forecast)['history-and-forecast']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast['history-and-forecast'].post(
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

export function getPostForecastOptimalParameterKey() {
  return ['forecast', '/forecast/optimal-parameter', 'POST'] as const
}

export function usePostForecastOptimalParameter<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.forecast)['optimal-parameter']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.forecast)['optimal-parameter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[0]
      options?: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastOptimalParameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.forecast)['optimal-parameter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[0]
        options?: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[0]
            options?: Parameters<(typeof client.forecast)['optimal-parameter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast['optimal-parameter'].post(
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

export function getPostForecastRerunKey() {
  return ['forecast', '/forecast/rerun', 'POST'] as const
}

export function usePostForecastRerun<
  TError = Exclude<Awaited<ReturnType<typeof client.forecast.rerun.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.forecast.rerun.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.forecast.rerun.post>[0]
      options?: Parameters<typeof client.forecast.rerun.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForecastRerunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.forecast.rerun.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.forecast.rerun.post>[0]
        options?: Parameters<typeof client.forecast.rerun.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.forecast.rerun.post>[0]
            options?: Parameters<typeof client.forecast.rerun.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.forecast.rerun.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetForecastResultJobIdKey(params: Parameters<typeof client.forecast.result>[0]) {
  return ['forecast', '/forecast/result/{jobId}', params] as const
}

export function useGetForecastResultJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.result>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.forecast.result>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastResultJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.forecast.result(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForecastResultJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.result>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.forecast.result>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastResultJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.result>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.forecast.result(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetForecastStatusJobIdKey(params: Parameters<typeof client.forecast.status>[0]) {
  return ['forecast', '/forecast/status/{jobId}', params] as const
}

export function useGetForecastStatusJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.forecast.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastStatusJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.forecast.status(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetForecastStatusJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.forecast.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.forecast.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetForecastStatusJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.forecast.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.forecast.status(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHyperparameterKey() {
  return ['hyperparameter', '/hyperparameter'] as const
}

export function useGetHyperparameter<
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hyperparameter.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHyperparameterKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hyperparameter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHyperparameter<
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.hyperparameter.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHyperparameterKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.hyperparameter.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.hyperparameter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHyperparameterKey() {
  return ['hyperparameter', '/hyperparameter', 'POST'] as const
}

export function usePostHyperparameter<
  TError = Exclude<Awaited<ReturnType<typeof client.hyperparameter.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hyperparameter.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.hyperparameter.post>[0]
      options?: Parameters<typeof client.hyperparameter.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHyperparameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hyperparameter.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hyperparameter.post>[0]
        options?: Parameters<typeof client.hyperparameter.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hyperparameter.post>[0]
            options?: Parameters<typeof client.hyperparameter.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hyperparameter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryAmazonIpiKey() {
  return ['inventory', '/inventory/amazon-ipi', 'POST'] as const
}

export function usePostInventoryAmazonIpi<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['amazon-ipi']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['amazon-ipi']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[0]
      options?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryAmazonIpiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['amazon-ipi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[0]
        options?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[0]
            options?: Parameters<(typeof client.inventory)['amazon-ipi']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['amazon-ipi'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryCaryyingCostKey() {
  return ['inventory', '/inventory/caryying-cost', 'POST'] as const
}

export function usePostInventoryCaryyingCost<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['caryying-cost']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['caryying-cost']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[0]
      options?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryCaryyingCostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['caryying-cost']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[0]
        options?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[0]
            options?: Parameters<(typeof client.inventory)['caryying-cost']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['caryying-cost'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryEoqKey() {
  return ['inventory', '/inventory/eoq', 'POST'] as const
}

export function usePostInventoryEoq<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.eoq.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.inventory.eoq.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.inventory.eoq.post>[0]
      options?: Parameters<typeof client.inventory.eoq.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryEoqKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.inventory.eoq.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.inventory.eoq.post>[0]
        options?: Parameters<typeof client.inventory.eoq.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.inventory.eoq.post>[0]
            options?: Parameters<typeof client.inventory.eoq.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory.eoq.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryFillRateKey() {
  return ['inventory', '/inventory/fill-rate', 'POST'] as const
}

export function usePostInventoryFillRate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['fill-rate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['fill-rate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['fill-rate']['post']>[0]
      options?: Parameters<(typeof client.inventory)['fill-rate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryFillRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['fill-rate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['fill-rate']['post']>[0]
        options?: Parameters<(typeof client.inventory)['fill-rate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['fill-rate']['post']>[0]
            options?: Parameters<(typeof client.inventory)['fill-rate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['fill-rate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryFinancialImapctForecastAccuracyKey() {
  return ['inventory', '/inventory/financial-imapct-forecast-accuracy', 'POST'] as const
}

export function usePostInventoryFinancialImapctForecastAccuracy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>[0]
      options?: Parameters<
        (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryFinancialImapctForecastAccuracyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.inventory)['financial-imapct-forecast-accuracy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
        >[0]
        options?: Parameters<
          (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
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
              (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
            >[0]
            options?: Parameters<
              (typeof client.inventory)['financial-imapct-forecast-accuracy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['financial-imapct-forecast-accuracy'].post(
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

export function getPostInventoryInventoryTurnoverKey() {
  return ['inventory', '/inventory/inventory-turnover', 'POST'] as const
}

export function usePostInventoryInventoryTurnover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['inventory-turnover']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['inventory-turnover']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[0]
      options?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryInventoryTurnoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['inventory-turnover']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[0]
        options?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[0]
            options?: Parameters<(typeof client.inventory)['inventory-turnover']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['inventory-turnover'].post(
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

export function getPostInventoryLtdKey() {
  return ['inventory', '/inventory/ltd', 'POST'] as const
}

export function usePostInventoryLtd<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.ltd.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.inventory.ltd.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.inventory.ltd.post>[0]
      options?: Parameters<typeof client.inventory.ltd.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryLtdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.inventory.ltd.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.inventory.ltd.post>[0]
        options?: Parameters<typeof client.inventory.ltd.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.inventory.ltd.post>[0]
            options?: Parameters<typeof client.inventory.ltd.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory.ltd.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryMoqKey() {
  return ['inventory', '/inventory/moq', 'POST'] as const
}

export function usePostInventoryMoq<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.moq.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.inventory.moq.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.inventory.moq.post>[0]
      options?: Parameters<typeof client.inventory.moq.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryMoqKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.inventory.moq.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.inventory.moq.post>[0]
        options?: Parameters<typeof client.inventory.moq.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.inventory.moq.post>[0]
            options?: Parameters<typeof client.inventory.moq.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory.moq.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryOptimalServiceLevelKey() {
  return ['inventory', '/inventory/optimal-service-level', 'POST'] as const
}

export function usePostInventoryOptimalServiceLevel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['optimal-service-level']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['optimal-service-level']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[0]
      options?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryOptimalServiceLevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['optimal-service-level']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[0]
        options?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[0]
            options?: Parameters<(typeof client.inventory)['optimal-service-level']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['optimal-service-level'].post(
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

export function getPostInventoryReorderPointKey() {
  return ['inventory', '/inventory/reorder-point', 'POST'] as const
}

export function usePostInventoryReorderPoint<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['reorder-point']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['reorder-point']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['reorder-point']['post']>[0]
      options?: Parameters<(typeof client.inventory)['reorder-point']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryReorderPointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['reorder-point']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['reorder-point']['post']>[0]
        options?: Parameters<(typeof client.inventory)['reorder-point']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['reorder-point']['post']>[0]
            options?: Parameters<(typeof client.inventory)['reorder-point']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['reorder-point'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventorySafetyStockKey() {
  return ['inventory', '/inventory/safety-stock', 'POST'] as const
}

export function usePostInventorySafetyStock<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['safety-stock']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['safety-stock']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['safety-stock']['post']>[0]
      options?: Parameters<(typeof client.inventory)['safety-stock']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventorySafetyStockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['safety-stock']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['safety-stock']['post']>[0]
        options?: Parameters<(typeof client.inventory)['safety-stock']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['safety-stock']['post']>[0]
            options?: Parameters<(typeof client.inventory)['safety-stock']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['safety-stock'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryServiceLevelKey() {
  return ['inventory', '/inventory/service-level', 'POST'] as const
}

export function usePostInventoryServiceLevel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inventory)['service-level']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inventory)['service-level']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.inventory)['service-level']['post']>[0]
      options?: Parameters<(typeof client.inventory)['service-level']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryServiceLevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inventory)['service-level']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.inventory)['service-level']['post']>[0]
        options?: Parameters<(typeof client.inventory)['service-level']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.inventory)['service-level']['post']>[0]
            options?: Parameters<(typeof client.inventory)['service-level']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory['service-level'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInventoryTurnsKey() {
  return ['inventory', '/inventory/turns', 'POST'] as const
}

export function usePostInventoryTurns<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory.turns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.inventory.turns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.inventory.turns.post>[0]
      options?: Parameters<typeof client.inventory.turns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInventoryTurnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.inventory.turns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.inventory.turns.post>[0]
        options?: Parameters<typeof client.inventory.turns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.inventory.turns.post>[0]
            options?: Parameters<typeof client.inventory.turns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inventory.turns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLifecycleManyToOneKey() {
  return ['lifecycle', '/lifecycle/many-to-one', 'POST'] as const
}

export function usePostLifecycleManyToOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lifecycle)['many-to-one']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lifecycle)['many-to-one']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[0]
      options?: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLifecycleManyToOneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.lifecycle)['many-to-one']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[0]
        options?: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[0]
            options?: Parameters<(typeof client.lifecycle)['many-to-one']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lifecycle['many-to-one'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLifecycleOneToOneKey() {
  return ['lifecycle', '/lifecycle/one-to-one', 'POST'] as const
}

export function usePostLifecycleOneToOne<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.lifecycle)['one-to-one']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.lifecycle)['one-to-one']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[0]
      options?: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLifecycleOneToOneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.lifecycle)['one-to-one']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[0]
        options?: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[0]
            options?: Parameters<(typeof client.lifecycle)['one-to-one']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lifecycle['one-to-one'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOutlierKey() {
  return ['outlier', '/outlier', 'POST'] as const
}

export function usePostOutlier<
  TError = Exclude<Awaited<ReturnType<typeof client.outlier.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.outlier.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.outlier.post>[0]
      options?: Parameters<typeof client.outlier.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOutlierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.outlier.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.outlier.post>[0]
        options?: Parameters<typeof client.outlier.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.outlier.post>[0]
            options?: Parameters<typeof client.outlier.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.outlier.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioKey() {
  return ['portfolio', '/portfolio', 'POST'] as const
}

export function usePostPortfolio<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolio.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.post>[0]
      options?: Parameters<typeof client.portfolio.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.portfolio.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.post>[0]
        options?: Parameters<typeof client.portfolio.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.post>[0]
            options?: Parameters<typeof client.portfolio.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioAbcKey() {
  return ['portfolio', '/portfolio/abc', 'POST'] as const
}

export function usePostPortfolioAbc<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.abc.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolio.abc.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.abc.post>[0]
      options?: Parameters<typeof client.portfolio.abc.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioAbcKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.portfolio.abc.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.abc.post>[0]
        options?: Parameters<typeof client.portfolio.abc.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.abc.post>[0]
            options?: Parameters<typeof client.portfolio.abc.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.abc.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortfolioFileToPortfolioKey() {
  return ['portfolio', '/portfolio/file-to-portfolio', 'POST'] as const
}

export function usePostPortfolioFileToPortfolio<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio)['file-to-portfolio']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio)['file-to-portfolio']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[0]
      options?: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioFileToPortfolioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio)['file-to-portfolio']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[0]
        options?: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[0]
            options?: Parameters<(typeof client.portfolio)['file-to-portfolio']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio['file-to-portfolio'].post(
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

export function getPostPortfolioForecastPerformanceRewindKey() {
  return ['portfolio', '/portfolio/forecast-performance-rewind', 'POST'] as const
}

export function usePostPortfolioForecastPerformanceRewind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.portfolio)['forecast-performance-rewind']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.portfolio)['forecast-performance-rewind']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[0]
      options?: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioForecastPerformanceRewindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.portfolio)['forecast-performance-rewind']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[0]
        options?: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.portfolio)['forecast-performance-rewind']['post']>[0]
            options?: Parameters<
              (typeof client.portfolio)['forecast-performance-rewind']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio['forecast-performance-rewind'].post(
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

export function getPostPortfolioXyzKey() {
  return ['portfolio', '/portfolio/xyz', 'POST'] as const
}

export function usePostPortfolioXyz<
  TError = Exclude<Awaited<ReturnType<typeof client.portfolio.xyz.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.portfolio.xyz.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.portfolio.xyz.post>[0]
      options?: Parameters<typeof client.portfolio.xyz.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPortfolioXyzKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.portfolio.xyz.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.portfolio.xyz.post>[0]
        options?: Parameters<typeof client.portfolio.xyz.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.portfolio.xyz.post>[0]
            options?: Parameters<typeof client.portfolio.xyz.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.portfolio.xyz.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPricingBundlePricingKey() {
  return ['pricing', '/pricing/bundle-pricing', 'POST'] as const
}

export function usePostPricingBundlePricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['bundle-pricing']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['bundle-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingBundlePricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.pricing)['bundle-pricing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[0]
        options?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[0]
            options?: Parameters<(typeof client.pricing)['bundle-pricing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing['bundle-pricing'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPricingCompetitivePricingKey() {
  return ['pricing', '/pricing/competitive-pricing', 'POST'] as const
}

export function usePostPricingCompetitivePricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['competitive-pricing']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['competitive-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingCompetitivePricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.pricing)['competitive-pricing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[0]
        options?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[0]
            options?: Parameters<(typeof client.pricing)['competitive-pricing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing['competitive-pricing'].post(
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

export function getPostPricingCostPlusPricingKey() {
  return ['pricing', '/pricing/cost-plus-pricing', 'POST'] as const
}

export function usePostPricingCostPlusPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['cost-plus-pricing']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['cost-plus-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingCostPlusPricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.pricing)['cost-plus-pricing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[0]
        options?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[0]
            options?: Parameters<(typeof client.pricing)['cost-plus-pricing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing['cost-plus-pricing'].post(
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

export function getPostPricingDecoyPricingKey() {
  return ['pricing', '/pricing/decoy-pricing', 'POST'] as const
}

export function usePostPricingDecoyPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['decoy-pricing']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['decoy-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingDecoyPricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.pricing)['decoy-pricing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[0]
        options?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[0]
            options?: Parameters<(typeof client.pricing)['decoy-pricing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing['decoy-pricing'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPricingOddPricingKey() {
  return ['pricing', '/pricing/odd-pricing', 'POST'] as const
}

export function usePostPricingOddPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['odd-pricing']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['odd-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingOddPricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.pricing)['odd-pricing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[0]
        options?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[0]
            options?: Parameters<(typeof client.pricing)['odd-pricing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing['odd-pricing'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPricingPenetrationPricingKey() {
  return ['pricing', '/pricing/penetration-pricing', 'POST'] as const
}

export function usePostPricingPenetrationPricing<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['penetration-pricing']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['penetration-pricing']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[0]
      options?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingPenetrationPricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.pricing)['penetration-pricing']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[0]
        options?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[0]
            options?: Parameters<(typeof client.pricing)['penetration-pricing']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing['penetration-pricing'].post(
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

export function getPostPricingPriceElasticityOfDemandKey() {
  return ['pricing', '/pricing/price-elasticity-of-demand', 'POST'] as const
}

export function usePostPricingPriceElasticityOfDemand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.pricing)['price-elasticity-of-demand']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.pricing)['price-elasticity-of-demand']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[0]
      options?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPricingPriceElasticityOfDemandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.pricing)['price-elasticity-of-demand']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[0]
        options?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[0]
            options?: Parameters<(typeof client.pricing)['price-elasticity-of-demand']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.pricing['price-elasticity-of-demand'].post(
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

export function getGetReportPerformanceSkuRationalizationPlanningLevelIdKey(
  params: Parameters<(typeof client.report.performance)['sku-rationalization']>[0],
) {
  return ['report', '/report/performance/sku-rationalization/{planningLevelId}', params] as const
}

export function useGetReportPerformanceSkuRationalizationPlanningLevelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.report.performance)['sku-rationalization']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPerformanceSkuRationalizationPlanningLevelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.report.performance['sku-rationalization'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportPerformanceSkuRationalizationPlanningLevelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.report.performance)['sku-rationalization']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPerformanceSkuRationalizationPlanningLevelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.report.performance)['sku-rationalization']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.report.performance['sku-rationalization'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportPerformancePlanningLevelIdKey(
  params: Parameters<typeof client.report.performance>[0],
) {
  return ['report', '/report/performance/{planningLevelId}', params] as const
}

export function useGetReportPerformancePlanningLevelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.performance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.performance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPerformancePlanningLevelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.performance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportPerformancePlanningLevelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.report.performance>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.report.performance>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPerformancePlanningLevelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.report.performance>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.performance(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportPlanningLevelOrganizationKey() {
  return ['report', '/report/planning-level/organization'] as const
}

export function useGetReportPlanningLevelOrganization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.report)['planning-level']['organization']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPlanningLevelOrganizationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.report['planning-level'].organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportPlanningLevelOrganization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.report)['planning-level']['organization']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPlanningLevelOrganizationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.report)['planning-level']['organization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.report['planning-level'].organization.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportPlanningLevelUserKey() {
  return ['report', '/report/planning-level/user'] as const
}

export function useGetReportPlanningLevelUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.report)['planning-level']['user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPlanningLevelUserKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report['planning-level'].user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportPlanningLevelUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.report)['planning-level']['user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportPlanningLevelUserKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.report)['planning-level']['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report['planning-level'].user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportUserKey() {
  return ['report', '/report/user'] as const
}

export function useGetReportUser<
  TError = Exclude<Awaited<ReturnType<typeof client.report.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.report.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportUser<
  TError = Exclude<Awaited<ReturnType<typeof client.report.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.report.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.report.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.report.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
