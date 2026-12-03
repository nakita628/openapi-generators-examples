import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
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

export function getPostCreatePermitMutationKey() {
  return ['createPermit', '/createPermit', 'POST'] as const
}

export function getPostCreatePermitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.createPermit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.createPermit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.createPermit.post>[0]
      options?: Parameters<typeof client.createPermit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreatePermitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.createPermit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCreatePermit<
  TError = Exclude<Awaited<ReturnType<typeof client.createPermit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.createPermit.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.createPermit.post>[0]
          options?: Parameters<typeof client.createPermit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCreatePermitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostDisableMutationKey() {
  return ['disable', '/disable', 'POST'] as const
}

export function getPostDisableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.disable.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.disable.post>[0]
      options?: Parameters<typeof client.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.disable.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.disable.post>[0]
          options?: Parameters<typeof client.disable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDisableMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostDisablePermitMutationKey() {
  return ['disablePermit', '/disablePermit', 'POST'] as const
}

export function getPostDisablePermitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.disablePermit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.disablePermit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.disablePermit.post>[0]
      options?: Parameters<typeof client.disablePermit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisablePermitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.disablePermit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostDisablePermit<
  TError = Exclude<Awaited<ReturnType<typeof client.disablePermit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.disablePermit.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.disablePermit.post>[0]
          options?: Parameters<typeof client.disablePermit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDisablePermitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostListRecurringDetailsMutationKey() {
  return ['listRecurringDetails', '/listRecurringDetails', 'POST'] as const
}

export function getPostListRecurringDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listRecurringDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listRecurringDetails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listRecurringDetails.post>[0]
      options?: Parameters<typeof client.listRecurringDetails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListRecurringDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listRecurringDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostListRecurringDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.listRecurringDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.listRecurringDetails.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.listRecurringDetails.post>[0]
          options?: Parameters<typeof client.listRecurringDetails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostListRecurringDetailsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostNotifyShopperMutationKey() {
  return ['notifyShopper', '/notifyShopper', 'POST'] as const
}

export function getPostNotifyShopperMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifyShopper.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notifyShopper.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notifyShopper.post>[0]
      options?: Parameters<typeof client.notifyShopper.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotifyShopperMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifyShopper.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNotifyShopper<
  TError = Exclude<Awaited<ReturnType<typeof client.notifyShopper.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notifyShopper.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notifyShopper.post>[0]
          options?: Parameters<typeof client.notifyShopper.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotifyShopperMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostScheduleAccountUpdaterMutationKey() {
  return ['scheduleAccountUpdater', '/scheduleAccountUpdater', 'POST'] as const
}

export function getPostScheduleAccountUpdaterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduleAccountUpdater.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.scheduleAccountUpdater.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.scheduleAccountUpdater.post>[0]
      options?: Parameters<typeof client.scheduleAccountUpdater.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduleAccountUpdaterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scheduleAccountUpdater.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostScheduleAccountUpdater<
  TError = Exclude<Awaited<ReturnType<typeof client.scheduleAccountUpdater.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.scheduleAccountUpdater.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.scheduleAccountUpdater.post>[0]
          options?: Parameters<typeof client.scheduleAccountUpdater.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScheduleAccountUpdaterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
