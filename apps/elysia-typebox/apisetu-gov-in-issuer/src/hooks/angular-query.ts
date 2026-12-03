import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getYourPullDOCRequestAPIPathKey() {
  return ['Your Pull DOC Request API Path'] as const
}

export function getYourPullURIRequestAPIPathKey() {
  return ['Your Pull URI Request API Path'] as const
}

export function getPostYourPullDOCRequestAPIPathMutationKey() {
  return ['Your Pull DOC Request API Path', '/Your Pull DOC Request API Path', 'POST'] as const
}

export function getPostYourPullDOCRequestAPIPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[0]
      options?: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYourPullDOCRequestAPIPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['Your Pull DOC Request API Path'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostYourPullDOCRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[0]
          options?: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostYourPullDOCRequestAPIPathMutationOptions<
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

export function getPostYourPullURIRequestAPIPathMutationKey() {
  return ['Your Pull URI Request API Path', '/Your Pull URI Request API Path', 'POST'] as const
}

export function getPostYourPullURIRequestAPIPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[0]
      options?: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYourPullURIRequestAPIPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['Your Pull URI Request API Path'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostYourPullURIRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[0]
          options?: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostYourPullURIRequestAPIPathMutationOptions<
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
