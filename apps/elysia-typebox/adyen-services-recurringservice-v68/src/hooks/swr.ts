import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCreatePermitKey() {
  return ['createPermit'] as const
}

export function getDisableKey() {
  return ['disable'] as const
}

export function getDisablePermitKey() {
  return ['disablePermit'] as const
}

export function getListRecurringDetailsKey() {
  return ['listRecurringDetails'] as const
}

export function getNotifyShopperKey() {
  return ['notifyShopper'] as const
}

export function getScheduleAccountUpdaterKey() {
  return ['scheduleAccountUpdater'] as const
}

export function getPostCreatePermitKey() {
  return ['createPermit', '/createPermit', 'POST'] as const
}

export function usePostCreatePermit<
  TError = Exclude<Awaited<ReturnType<typeof client.createPermit.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.createPermit.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.createPermit.post>[0]
      options?: Parameters<typeof client.createPermit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreatePermitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.createPermit.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.createPermit.post>[0]
        options?: Parameters<typeof client.createPermit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.createPermit.post>[0]
            options?: Parameters<typeof client.createPermit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.createPermit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDisableKey() {
  return ['disable', '/disable', 'POST'] as const
}

export function usePostDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.disable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.disable.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.disable.post>[0]
      options?: Parameters<typeof client.disable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.disable.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.disable.post>[0]
        options?: Parameters<typeof client.disable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.disable.post>[0]
            options?: Parameters<typeof client.disable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDisablePermitKey() {
  return ['disablePermit', '/disablePermit', 'POST'] as const
}

export function usePostDisablePermit<
  TError = Exclude<Awaited<ReturnType<typeof client.disablePermit.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.disablePermit.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.disablePermit.post>[0]
      options?: Parameters<typeof client.disablePermit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDisablePermitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.disablePermit.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.disablePermit.post>[0]
        options?: Parameters<typeof client.disablePermit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.disablePermit.post>[0]
            options?: Parameters<typeof client.disablePermit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.disablePermit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListRecurringDetailsKey() {
  return ['listRecurringDetails', '/listRecurringDetails', 'POST'] as const
}

export function usePostListRecurringDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.listRecurringDetails.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listRecurringDetails.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listRecurringDetails.post>[0]
      options?: Parameters<typeof client.listRecurringDetails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListRecurringDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.listRecurringDetails.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listRecurringDetails.post>[0]
        options?: Parameters<typeof client.listRecurringDetails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listRecurringDetails.post>[0]
            options?: Parameters<typeof client.listRecurringDetails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listRecurringDetails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotifyShopperKey() {
  return ['notifyShopper', '/notifyShopper', 'POST'] as const
}

export function usePostNotifyShopper<
  TError = Exclude<Awaited<ReturnType<typeof client.notifyShopper.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.notifyShopper.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notifyShopper.post>[0]
      options?: Parameters<typeof client.notifyShopper.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotifyShopperKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.notifyShopper.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notifyShopper.post>[0]
        options?: Parameters<typeof client.notifyShopper.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notifyShopper.post>[0]
            options?: Parameters<typeof client.notifyShopper.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifyShopper.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScheduleAccountUpdaterKey() {
  return ['scheduleAccountUpdater', '/scheduleAccountUpdater', 'POST'] as const
}

export function usePostScheduleAccountUpdater<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduleAccountUpdater.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.scheduleAccountUpdater.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scheduleAccountUpdater.post>[0]
      options?: Parameters<typeof client.scheduleAccountUpdater.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScheduleAccountUpdaterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.scheduleAccountUpdater.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scheduleAccountUpdater.post>[0]
        options?: Parameters<typeof client.scheduleAccountUpdater.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scheduleAccountUpdater.post>[0]
            options?: Parameters<typeof client.scheduleAccountUpdater.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scheduleAccountUpdater.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
