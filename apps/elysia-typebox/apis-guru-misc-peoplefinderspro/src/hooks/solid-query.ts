import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAddressKey() {
  return ['address'] as const
}

export function getContactKey() {
  return ['contact'] as const
}

export function getEmailKey() {
  return ['email'] as const
}

export function getIdentityKey() {
  return ['identity'] as const
}

export function getPhoneKey() {
  return ['phone'] as const
}

export function getPostAddressAutocompleteMutationKey() {
  return ['address', '/address/autocomplete', 'POST'] as const
}

export function getPostAddressAutocompleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.address.autocomplete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.address.autocomplete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.address.autocomplete.post>[0]
      options?: Parameters<typeof client.address.autocomplete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAddressAutocompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.address.autocomplete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAddressAutocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.address.autocomplete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.address.autocomplete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.address.autocomplete.post>[0]
            options?: Parameters<typeof client.address.autocomplete.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAddressAutocompleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostContactEnrichMutationKey() {
  return ['contact', '/contact/enrich', 'POST'] as const
}

export function getPostContactEnrichMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contact.enrich.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.contact.enrich.post>[0]
      options?: Parameters<typeof client.contact.enrich.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactEnrichMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contact.enrich.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostContactEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contact.enrich.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.contact.enrich.post>[0]
            options?: Parameters<typeof client.contact.enrich.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostContactEnrichMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEmailEnrichMutationKey() {
  return ['email', '/email/enrich', 'POST'] as const
}

export function getPostEmailEnrichMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.email.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.email.enrich.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.email.enrich.post>[0]
      options?: Parameters<typeof client.email.enrich.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailEnrichMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.email.enrich.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEmailEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.email.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.email.enrich.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.email.enrich.post>[0]
            options?: Parameters<typeof client.email.enrich.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEmailEnrichMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIdentityVerifyIdMutationKey() {
  return ['identity', '/identity/verify_id', 'POST'] as const
}

export function getPostIdentityVerifyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.verify_id.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.identity.verify_id.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.identity.verify_id.post>[0]
      options?: Parameters<typeof client.identity.verify_id.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdentityVerifyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.identity.verify_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIdentityVerifyId<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.verify_id.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.identity.verify_id.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.identity.verify_id.post>[0]
            options?: Parameters<typeof client.identity.verify_id.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdentityVerifyIdMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPhoneEnrichMutationKey() {
  return ['phone', '/phone/enrich', 'POST'] as const
}

export function getPostPhoneEnrichMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.phone.enrich.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.phone.enrich.post>[0]
      options?: Parameters<typeof client.phone.enrich.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPhoneEnrichMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.phone.enrich.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPhoneEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.enrich.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.phone.enrich.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.phone.enrich.post>[0]
            options?: Parameters<typeof client.phone.enrich.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPhoneEnrichMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
