import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAddressAutocompleteKey() {
  return ['address', '/address/autocomplete', 'POST'] as const
}

export function usePostAddressAutocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.address.autocomplete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.address.autocomplete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.address.autocomplete.post>[0]
      options?: Parameters<typeof client.address.autocomplete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAddressAutocompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.address.autocomplete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.address.autocomplete.post>[0]
        options?: Parameters<typeof client.address.autocomplete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.address.autocomplete.post>[0]
            options?: Parameters<typeof client.address.autocomplete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.address.autocomplete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContactEnrichKey() {
  return ['contact', '/contact/enrich', 'POST'] as const
}

export function usePostContactEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.contact.enrich.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contact.enrich.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contact.enrich.post>[0]
      options?: Parameters<typeof client.contact.enrich.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContactEnrichKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contact.enrich.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contact.enrich.post>[0]
        options?: Parameters<typeof client.contact.enrich.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contact.enrich.post>[0]
            options?: Parameters<typeof client.contact.enrich.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contact.enrich.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmailEnrichKey() {
  return ['email', '/email/enrich', 'POST'] as const
}

export function usePostEmailEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.email.enrich.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.email.enrich.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.email.enrich.post>[0]
      options?: Parameters<typeof client.email.enrich.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmailEnrichKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.email.enrich.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.email.enrich.post>[0]
        options?: Parameters<typeof client.email.enrich.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.email.enrich.post>[0]
            options?: Parameters<typeof client.email.enrich.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.email.enrich.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIdentityVerifyIdKey() {
  return ['identity', '/identity/verify_id', 'POST'] as const
}

export function usePostIdentityVerifyId<
  TError = Exclude<Awaited<ReturnType<typeof client.identity.verify_id.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.identity.verify_id.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.identity.verify_id.post>[0]
      options?: Parameters<typeof client.identity.verify_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIdentityVerifyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.identity.verify_id.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.identity.verify_id.post>[0]
        options?: Parameters<typeof client.identity.verify_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.identity.verify_id.post>[0]
            options?: Parameters<typeof client.identity.verify_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.identity.verify_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPhoneEnrichKey() {
  return ['phone', '/phone/enrich', 'POST'] as const
}

export function usePostPhoneEnrich<
  TError = Exclude<Awaited<ReturnType<typeof client.phone.enrich.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.phone.enrich.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.phone.enrich.post>[0]
      options?: Parameters<typeof client.phone.enrich.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPhoneEnrichKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.phone.enrich.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.phone.enrich.post>[0]
        options?: Parameters<typeof client.phone.enrich.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.phone.enrich.post>[0]
            options?: Parameters<typeof client.phone.enrich.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.phone.enrich.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
