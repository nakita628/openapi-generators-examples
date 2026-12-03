import { Hono } from 'hono'
import {
  getAbbreviationBooksJsonHandler,
  getAbbreviationBooksTxtHandler,
  getAbbreviationBooksShaHandler,
  getAbbreviationChecksumJsonHandler,
  getAbbreviationChecksumTxtHandler,
  getAbbreviationChecksumShaHandler,
  getAbbreviationBookJsonHandler,
  getAbbreviationBookShaHandler,
  getAbbreviationBookChaptersJsonHandler,
  getAbbreviationBookChaptersTxtHandler,
  getAbbreviationBookChaptersShaHandler,
  getAbbreviationBookChecksumJsonHandler,
  getAbbreviationBookChecksumTxtHandler,
  getAbbreviationBookChecksumShaHandler,
  getAbbreviationBookChapterJsonHandler,
  getAbbreviationBookChapterShaHandler,
} from '../routes'

export const abbreviationHandler = new Hono()
  .get(
    '/:abbreviation/books.json',
    getAbbreviationBooksJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/books.txt',
    getAbbreviationBooksTxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/books.sha',
    getAbbreviationBooksShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/checksum.json',
    getAbbreviationChecksumJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/checksum.txt',
    getAbbreviationChecksumTxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/checksum.sha',
    getAbbreviationChecksumShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book.json',
    getAbbreviationBookJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book.sha',
    getAbbreviationBookShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/chapters.json',
    getAbbreviationBookChaptersJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/chapters.txt',
    getAbbreviationBookChaptersTxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/chapters.sha',
    getAbbreviationBookChaptersShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/checksum.json',
    getAbbreviationBookChecksumJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/checksum.txt',
    getAbbreviationBookChecksumTxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/checksum.sha',
    getAbbreviationBookChecksumShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/:chapter.json',
    getAbbreviationBookChapterJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:abbreviation/:book/:chapter.sha',
    getAbbreviationBookChapterShaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
